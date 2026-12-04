import { useEffect, useRef, useState } from "react";
import { GameWord, pick, shuffle } from "../game/gameData";
// import { pick, shuffle, type GameWord } from "../../game/gameData";

type Card = { key: string; pairId: string; kind: "term" | "meaning"; text: string; sub?: string };
type Props = {
  words: GameWord[];
  onRight: (id: string) => void;
  onWrong: (id: string) => void;
  onFinish: (result: { xp: number; correct: number; mistakes: number }) => void;
};

const PAIRS = 6;

function buildCards(words: GameWord[]): Card[] {
  const unique = [...new Map(words.map((w) => [w.meaning, w])).values()]; // tránh 2 thẻ trùng nghĩa
  const chosen = pick(unique, PAIRS);
  return shuffle(
    chosen.flatMap((w): Card[] => [
      { key: `${w.id}-t`, pairId: w.id, kind: "term", text: w.word, sub: w.reading !== w.word ? w.reading : undefined },
      { key: `${w.id}-m`, pairId: w.id, kind: "meaning", text: w.meaning },
    ]),
  );
}

export default function MatchGame({ words, onRight, onWrong, onFinish }: Props) {
  const [cards] = useState(() => buildCards(words));
  const [selected, setSelected] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [wrongKeys, setWrongKeys] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const finished = useRef(false);
  const pairCount = cards.length / 2;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (pairCount > 0 && matched.size === pairCount && !finished.current) {
      finished.current = true;
      const bonus = mistakes === 0 ? 10 : 0;
      timer.current = window.setTimeout(
        () => onFinish({ xp: pairCount * 5 + bonus, correct: pairCount, mistakes }),
        500,
      );
    }
  }, [matched, mistakes, pairCount, onFinish]);

  const click = (card: Card) => {
    if (matched.has(card.pairId) || wrongKeys.length > 0) return;
    if (!selected) return setSelected(card.key);
    if (selected === card.key) return setSelected(null);
    const first = cards.find((c) => c.key === selected);
    if (!first) return setSelected(card.key);
    if (first.kind === card.kind) return setSelected(card.key); // cùng loại thì đổi thẻ đang chọn
    if (first.pairId === card.pairId) {
      setMatched((m) => new Set(m).add(card.pairId));
      onRight(card.pairId);
      setSelected(null);
    } else {
      setWrongKeys([first.key, card.key]);
      setMistakes((n) => n + 1);
      onWrong(first.pairId);
      onWrong(card.pairId);
      timer.current = window.setTimeout(() => {
        setWrongKeys([]);
        setSelected(null);
      }, 600);
    }
  };

  if (cards.length < 4) {
    return <p className="text-sm text-[var(--mut)]">Cần ít nhất 2 từ để chơi chế độ này.</p>;
  }

  return (
    <div className="grid gap-4">
      <p className="text-sm text-[var(--mut)]">
        Ghép từ với nghĩa đúng · Đã ghép {matched.size}/{pairCount} · Sai {mistakes} lần
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {cards.map((card) => {
          const isMatched = matched.has(card.pairId);
          const isWrong = wrongKeys.includes(card.key);
          const isSelected = selected === card.key;
          const state = isMatched
            ? "border-transparent bg-[var(--bg)] opacity-40"
            : isWrong
              ? "border-[var(--bad)] bg-[var(--badbg)]"
              : isSelected
                ? "border-[var(--acc)] bg-[var(--bg)]"
                : "border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]";
          return (
            <button
              key={card.key}
              type="button"
              disabled={isMatched}
              onClick={() => click(card)}
              className={`flex min-h-24 flex-col items-center justify-center gap-1 rounded-2xl border-2 p-3 text-center transition-colors ${state}`}
            >
              <span className={card.kind === "term" ? "text-xl font-bold" : "text-base"}>{card.text}</span>
              {card.sub && <span className="text-sm text-[var(--mut)]">{card.sub}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}