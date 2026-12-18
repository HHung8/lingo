import { useEffect, useMemo, useState } from "react";
import type { ReadingContent, ReadingVocab } from "../types";

type Unit = { text: string; ruby?: string };
type Token = { units: Unit[]; surface: string; vocab?: ReadingVocab };
type Tab = "original" | "translation" | "bilingual";
type Tip = { vocab: ReadingVocab; surface: string; x: number; y: number; above: boolean };

// "{書|か}いた" -> [{text:"書",ruby:"か"},{text:"い"},{text:"た"}]
function parseUnits(src: string): Unit[] {
  const units: Unit[] = [];
  const re = /\{([^|{}]+)\|([^{}]+)\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    for (const ch of src.slice(last, m.index)) units.push({ text: ch });
    units.push({ text: m[1], ruby: m[2] });
    last = m.index + m[0].length;
  }
  for (const ch of src.slice(last)) units.push({ text: ch });
  return units;
}

function tokenize(src: string, forms: Map<string, ReadingVocab>, maxLen: number): Token[] {
  const units = parseUnits(src);
  const tokens: Token[] = [];
  let i = 0;
  while (i < units.length) {
    let found: { end: number; surface: string; vocab: ReadingVocab } | null = null;
    let acc = "";
    for (let j = i; j < units.length && acc.length < maxLen; j++) {
      acc += units[j].text;
      const vocab = forms.get(acc);
      if (vocab) found = { end: j + 1, surface: acc, vocab };
    }
    if (found) {
      tokens.push({ units: units.slice(i, found.end), surface: found.surface, vocab: found.vocab });
      i = found.end;
    } else {
      tokens.push({ units: [units[i]], surface: units[i].text });
      i += 1;
    }
  }
  return tokens;
}

const TABS: { id: Tab; label: string }[] = [
  { id: "original", label: "Bản gốc" },
  { id: "translation", label: "Bản dịch" },
  { id: "bilingual", label: "Song ngữ" },
];

export default function ReadingViewer({ reading }: { reading: ReadingContent }) {
  const [tab, setTab] = useState<Tab>("original");
  const [furigana, setFurigana] = useState(true);
  const [dictionary, setDictionary] = useState(true);
  const [tip, setTip] = useState<Tip | null>(null);

  const { forms, maxLen } = useMemo(() => {
    const map = new Map<string, ReadingVocab>();
    for (const v of reading.vocab) {
      map.set(v.word, v);
      for (const f of v.forms ?? []) map.set(f, v);
    }
    return { forms: map, maxLen: Math.max(1, ...[...map.keys()].map((k) => k.length)) };
  }, [reading.vocab]);

  const paragraphs = useMemo(
    () => reading.paragraphs.map((p) => ({ ...p, tokens: tokenize(p.ja, forms, maxLen) })),
    [reading.paragraphs, forms, maxLen],
  );

  // Chạm ra ngoài thì đóng popup (cho điện thoại)
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest("[data-word]")) setTip(null);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  const showTip = (el: HTMLElement, vocab: ReadingVocab, surface: string) => {
    const r = el.getBoundingClientRect();
    const w = Math.min(320, window.innerWidth - 16);
    const above = r.bottom + 240 > window.innerHeight && r.top > 240;
    setTip({
      vocab,
      surface,
      x: Math.max(8, Math.min(r.left, window.innerWidth - w - 8)),
      y: above ? r.top - 8 : r.bottom + 8,
      above,
    });
  };

  const renderJa = (tokens: Token[]) =>
    tokens.map((token, ti) => {
      const inner = token.units.map((u, ui) =>
        furigana && u.ruby ? (
          <ruby key={ui}>
            {u.text}
            <rt className="text-[0.5em] font-normal text-[var(--mut)]">{u.ruby}</rt>
          </ruby>
        ) : (
          <span key={ui}>{u.text}</span>
        ),
      );
      if (!dictionary || !token.vocab) return <span key={ti}>{inner}</span>;
      const { vocab, surface } = token;
      return (
        <span
          key={ti}
          data-word
          tabIndex={0}
          className="cursor-help underline decoration-[var(--acc)] decoration-1 underline-offset-4 hover:bg-[var(--bg)]"
          onMouseEnter={(e) => showTip(e.currentTarget, vocab, surface)}
          onMouseLeave={() => setTip(null)}
          onFocus={(e) => showTip(e.currentTarget, vocab, surface)}
          onBlur={() => setTip(null)}
          onClick={(e) => showTip(e.currentTarget, vocab, surface)}
        >
          {inner}
        </span>
      );
    });

  const toggleClass = (on: boolean) =>
    `rounded-lg px-3 py-1.5 text-sm font-bold transition-colors ${on ? "bg-[var(--acc)] text-white" : "text-[var(--mut)] hover:text-[var(--acc)]"
    }`;

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
      <div role="tablist" className="flex gap-5 overflow-x-auto whitespace-nowrap border-b border-[var(--line)]">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`-mb-px border-b-2 pb-2 font-bold ${tab === id ? "border-[var(--acc)] text-[var(--acc)]" : "border-transparent text-[var(--mut)]"
              }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab !== "translation" && (
        <div className="inline-flex w-fit gap-1 rounded-xl border border-[var(--line)] p-1">
          <button className={toggleClass(furigana)} aria-pressed={furigana} onClick={() => setFurigana((v) => !v)}>
            ふ Furigana
          </button>
          <button className={toggleClass(dictionary)} aria-pressed={dictionary} onClick={() => setDictionary((v) => !v)}>
            辞 Từ điển
          </button>
        </div>
      )}

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 text-base leading-[2.4] sm:text-lg sm:leading-[2.6] [overflow-wrap:anywhere]">
        {paragraphs.map((p, i) => (
          <div key={i}>
            {tab !== "translation" && <p className="reading-ja min-w-0">{renderJa(p.tokens)}</p>}
            {tab !== "original" && (
              <p className={tab === "bilingual" ? "text-base leading-7 text-[var(--mut)]" : ""}>
                {p.vi || "(Chưa có bản dịch)"}
              </p>
            )}
          </div>
        ))}
      </div>

      {tip && (
        <div
          role="tooltip"
          className="pointer-events-none fixed z-50 w-80 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 shadow-xl"
          style={{ left: tip.x, top: tip.y, transform: tip.above ? "translateY(-100%)" : undefined }}
        >
          <div className="flex items-start justify-between gap-3">
            <b className="text-2xl">{tip.vocab.word}</b>
            {tip.vocab.level && (
              <span className="rounded-lg bg-[var(--bg)] px-2 py-1 text-sm font-bold text-[var(--acc)]">
                {tip.vocab.level}
              </span>
            )}
          </div>
          <p className="text-[var(--mut)]">{tip.vocab.reading}</p>
          {tip.vocab.romaji && <p className="text-sm italic text-[var(--mut)]">{tip.vocab.romaji}</p>}
          {tip.surface !== tip.vocab.word && (
            <p className="mt-1 text-sm text-[var(--mut)]">Dạng trong bài: {tip.surface}</p>
          )}
          {tip.vocab.pos && <p className="mt-2 text-sm font-bold uppercase text-[var(--acc)]">{tip.vocab.pos}</p>}
          <ul className="mt-2 grid gap-1 border-t border-[var(--line)] pt-2 text-sm leading-6">
            {tip.vocab.meanings.map((m) => (
              <li key={m}>· {m}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}