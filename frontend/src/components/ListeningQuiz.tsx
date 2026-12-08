import { useEffect, useMemo, useRef, useState } from "react";
import { parseUnits } from "../game/sentenceData";
import { speak, speakLines, speechSupported, type SpeechLine } from "../game/speech";
import type { ListeningQuestion } from "../types";
import VoicePicker from "./VoicePicker";
import UnitsView from "./UnitsView";

const TYPE_LABEL: Record<ListeningQuestion["type"], string> = {
  task: "課題理解 · Hiểu nhiệm vụ",
  point: "ポイント理解 · Hiểu điểm quan trọng",
  utterance: "発話表現 · Diễn đạt bằng lời",
  response: "即時応答 · Trả lời nhanh",
};
const SPEEDS = [0.75, 1, 1.25];
const plain = (s: string) => s.replace(/\{([^|{}]+)\|[^{}]+\}/g, "$1");

export default function ListeningQuiz({ questions }: { questions: ListeningQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);
  const q = questions[index];

  const sequence = useMemo<SpeechLine[]>(() => {
    if (!q) return [];
    const ids = new Map<string, number>();
    const idOf = (s?: string) => {
      const k = s ?? "";
      if (!ids.has(k)) ids.set(k, ids.size);
      return ids.get(k) ?? 0;
    };
    const dialogue = q.lines.map((l) => ({ text: plain(l.ja), speaker: idOf(l.speaker) }));
    const ask = q.question ? [{ text: plain(q.question), speaker: idOf("__question") }] : [];
    // JLPT đọc câu hỏi trước và sau hội thoại
    return q.type === "task" || q.type === "point" ? [...ask, ...dialogue, ...ask] : dialogue;
  }, [q]);

  const stop = () => {
    stopRef.current?.();
    stopRef.current = null;
    setPlaying(false);
  };
  useEffect(() => () => stopRef.current?.(), []);

  if (!q) return <p className="text-sm text-[var(--mut)]">Bài nghe này chưa có câu hỏi.</p>;
  const audioOnly = q.type === "utterance" || q.type === "response";

  const play = () => {
    stop();
    setPlaying(true);
    stopRef.current = speakLines(sequence, {
      rate: 0.9 * speed,
      onLine: () => {},
      onEnd: () => setPlaying(false),
    });
  };
  const playOption = (i: number) => {
    stop();
    speak(plain(q.options[i]), 0.9 * speed);
  };
  const choose = (i: number) => {
    if (picked !== null) return;
    stop();
    setPicked(i);
    setResults((r) => [...r, i === q.answerIndex]);
  };
  const next = () => {
    stop();
    if (index + 1 >= questions.length) return setFinished(true);
    setIndex((n) => n + 1);
    setPicked(null);
  };
  const restart = () => {
    stop();
    setIndex(0);
    setPicked(null);
    setResults([]);
    setFinished(false);
  };

  const pill = (on: boolean) =>
    `rounded-full border px-3 py-1 text-sm font-bold transition-colors ${
      on ? "border-[var(--acc)] bg-[var(--acc)] text-white" : "border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"
    }`;

  if (finished) {
    const score = results.filter(Boolean).length;
    const wrong = questions.map((item, i) => ({ item, i })).filter(({ i }) => !results[i]);
    return (
      <div className="grid gap-4">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6 text-center">
          <p className="text-3xl font-bold">
            {score}/{questions.length}
          </p>
          <p className="mt-1 text-[var(--mut)]">câu đúng</p>
        </div>
        {wrong.length > 0 && (
          <section className="grid gap-3">
            <b>Xem lại các câu sai</b>
            {wrong.map(({ item, i }) => (
              <div key={item.id} className="rounded-xl border border-[var(--line)] p-3 text-sm">
                <p className="font-bold">
                  Câu {i + 1} · {TYPE_LABEL[item.type]}
                </p>
                <p className="mt-1">Đáp án đúng: {item.options[item.answerIndex]}</p>
                <p className="mt-1 text-[var(--mut)]">{item.explanation}</p>
              </div>
            ))}
          </section>
        )}
        <button type="button" onClick={restart} className="w-fit rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white">
          Làm lại
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <p className="text-sm text-[var(--mut)]">
        Câu {index + 1}/{questions.length} · {TYPE_LABEL[q.type]}
      </p>

      {q.situation && <p className="rounded-xl bg-[var(--bg)] p-4 font-bold">{q.situation}</p>}

      {!speechSupported() && (
        <p className="text-sm text-[var(--bad)]">Trình duyệt này không hỗ trợ đọc giọng nói nên không phát được âm thanh.</p>
      )}

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
        {sequence.length > 0 &&
          (playing ? (
            <button type="button" onClick={stop} className="rounded-xl bg-[var(--acc)] px-6 py-3 font-bold text-white">
              ⏹ Dừng
            </button>
          ) : (
            <button type="button" onClick={play} className="rounded-xl bg-[var(--acc)] px-6 py-3 font-bold text-white">
              ▶ Nghe
            </button>
          ))}
        {audioOnly && <span className="text-sm text-[var(--mut)]">Bấm 🔊 ở từng đáp án để nghe</span>}
        <div className="ml-auto flex items-center gap-2">
          {SPEEDS.map((s) => (
            <button key={s} type="button" aria-pressed={speed === s} onClick={() => setSpeed(s)} className={pill(speed === s)}>
              {s}x
            </button>
          ))}
        </div>
      </div>
      <VoicePicker />
      <div className="grid gap-3">
        {q.options.map((opt, i) => {
          const state =
            picked === null
              ? "border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"
              : i === q.answerIndex
                ? "border-green-600 bg-green-50 text-green-800"
                : i === picked
                  ? "border-[var(--bad)] bg-[var(--badbg)]"
                  : "border-[var(--line)] bg-[var(--card)] opacity-50";
          return (
            <div key={i} className="flex items-stretch gap-2">
              {audioOnly && (
                <button
                  type="button"
                  onClick={() => playOption(i)}
                  aria-label={`Nghe đáp án ${i + 1}`}
                  className="rounded-2xl border-2 border-[var(--line)] bg-[var(--card)] px-4 hover:border-[var(--acc)]"
                >
                  🔊
                </button>
              )}
              <button
                type="button"
                disabled={picked !== null}
                onClick={() => choose(i)}
                className={`flex-1 rounded-2xl border-2 p-4 text-left font-bold transition-colors ${state}`}
              >
                <span className="mr-2 text-[var(--acc)]">{i + 1}.</span>
                {audioOnly && picked === null ? "Chọn đáp án này" : opt}
              </button>
            </div>
          );
        })}
      </div>

      {picked !== null && (
        <section className="grid gap-3 rounded-2xl border border-[var(--line)] p-4">
          <p className="font-bold">{picked === q.answerIndex ? "Chính xác!" : `Chưa đúng. Đáp án: ${q.answerIndex + 1}`}</p>
          {q.lines.length > 0 && (
            <ul className="grid gap-2">
              {q.lines.map((line, i) => (
                <li key={i}>
                  {line.speaker && <span className="mr-2 text-xs font-bold text-[var(--acc)]">{line.speaker}</span>}
                  <span className="text-lg leading-[2.4]">
                    <UnitsView units={parseUnits(line.ja)} />
                  </span>
                  {line.vi && <p className="text-sm text-[var(--mut)]">{line.vi}</p>}
                </li>
              ))}
            </ul>
          )}
          <p className="text-sm text-[var(--mut)]">{q.explanation}</p>
          <button type="button" onClick={next} className="w-fit rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white">
            {index + 1 >= questions.length ? "Xem kết quả" : "Câu tiếp"}
          </button>
        </section>
      )}
    </div>
  );
}