import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MAX_TRANSLATE_LENGTH, translateText, type TranslateDirection, type TranslateResult } from "../api/translate";
import { useAccount } from "../auth/AccountContext";

const DIRECTIONS: { value: TranslateDirection; label: string }[] = [
  { value: "auto", label: "Tự nhận diện" },
  { value: "ja-vi", label: "Nhật → Việt" },
  { value: "vi-ja", label: "Việt → Nhật" },
];

const buttonBase = "min-h-10 cursor-pointer rounded-lg px-4 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] disabled:cursor-not-allowed disabled:opacity-50";

/** Ô dịch tự do Nhật ↔ Việt, gọi POST /api/translate. */
export default function Translator({ initialText = "" }: { initialText?: string }) {
  const { account } = useAccount();
  const [text, setText] = useState(initialText);
  const [direction, setDirection] = useState<TranslateDirection>("auto");
  const [result, setResult] = useState<TranslateResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const requestId = useRef(0);

  useEffect(() => () => {
    requestId.current += 1;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const trimmed = text.trim();

  const submit = async () => {
    if (!trimmed || loading) return;
    const id = ++requestId.current;
    setLoading(true);
    setError("");
    setCopied(false);
    try {
      const next = await translateText(trimmed, direction);
      if (id === requestId.current) setResult(next);
    } catch (reason) {
      if (id === requestId.current) {
        setResult(null);
        setError(reason instanceof Error ? reason.message : "Không dịch được lúc này.");
      }
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  };

  const swap = () => {
    if (!result) return;
    setText(result.translation);
    setDirection(result.direction === "ja-vi" ? "vi-ja" : result.direction === "vi-ja" ? "ja-vi" : "auto");
    setResult(null);
    setError("");
  };

  const copy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.translation);
      setCopied(true);
    } catch {
      setError("Không sao chép được. Hãy bôi đen và sao chép thủ công.");
    }
  };

  const speak = (value: string) => {
    if (!("speechSynthesis" in window)) {
      setError("Trình duyệt này không hỗ trợ phát âm tự động.");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(value);
    utterance.lang = "ja-JP";
    utterance.rate = 0.85;
    const voice = window.speechSynthesis.getVoices().find((item) => item.lang.toLowerCase().startsWith("ja"));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  if (!account) {
    return (
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-sm sm:p-5">
        <p className="font-bold">Đăng nhập để dùng ô dịch</p>
        <p className="mt-1 text-[var(--mut)]">Tính năng dịch dành cho tài khoản đã đăng nhập.</p>
        <Link to="/ja/account" className="mt-3 inline-block font-bold text-[var(--acc)]">Đăng nhập →</Link>
      </div>
    );
  }

  const japaneseOutput = result?.direction === "vi-ja";

  return (
    <section aria-label="Ô dịch Nhật Việt" className="grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5">
      <div className="flex flex-wrap gap-1 rounded-xl bg-[var(--line)] p-1" role="group" aria-label="Chiều dịch">
        {DIRECTIONS.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={direction === item.value}
            onClick={() => setDirection(item.value)}
            className={`min-h-9 flex-1 cursor-pointer rounded-lg px-3 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--acc)] ${
              direction === item.value ? "bg-[var(--card)] text-[var(--ink)]" : "text-[var(--mut)] hover:text-[var(--ink)]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <label className="grid gap-1">
        <span className="sr-only">Văn bản cần dịch</span>
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value.slice(0, MAX_TRANSLATE_LENGTH))}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) void submit();
          }}
          rows={4}
          placeholder="Nhập câu tiếng Nhật hoặc tiếng Việt cần dịch…"
          className="w-full resize-y rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 font-[var(--disp)] text-lg leading-7 text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--acc)]"
        />
        <span className="text-right text-xs text-[var(--mut)]">{text.length} / {MAX_TRANSLATE_LENGTH} · Ctrl+Enter để dịch</span>
      </label>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={!trimmed || loading}
          onClick={() => void submit()}
          className={`${buttonBase} border border-[var(--acc)] bg-[var(--acc)] text-[var(--onacc)] hover:opacity-90`}
        >
          {loading ? "Đang dịch…" : "Dịch"}
        </button>
        <button
          type="button"
          disabled={!text && !result}
          onClick={() => { setText(""); setResult(null); setError(""); }}
          className={`${buttonBase} border border-[var(--line)] hover:border-[var(--acc)]`}
        >
          Xóa
        </button>
      </div>

      {error && <p className="rounded-xl bg-[var(--badbg)] p-3 text-sm text-[var(--bad)]" role="alert">{error}</p>}

      {result && (
        <div className="grid gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4" aria-live="polite">
          <p className={`whitespace-pre-wrap text-lg leading-7 ${japaneseOutput ? "font-[var(--disp)] text-xl" : ""}`}>
            {result.translation}
          </p>
          {result.reading && <p className="text-sm text-[var(--mut)]">{result.reading}</p>}
          <div className="mt-1 flex flex-wrap gap-2">
            <button type="button" onClick={() => void copy()} className={`${buttonBase} border border-[var(--line)] hover:border-[var(--acc)]`}>
              {copied ? "Đã sao chép" : "Sao chép"}
            </button>
            <button
              type="button"
              onClick={() => speak(japaneseOutput ? result.translation : trimmed)}
              className={`${buttonBase} border border-[var(--acc)] text-[var(--acc)] hover:bg-[var(--card)]`}
            >
              Nghe tiếng Nhật
            </button>
            <button type="button" onClick={swap} className={`${buttonBase} border border-[var(--line)] hover:border-[var(--acc)]`}>
              ⇄ Đảo chiều
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
