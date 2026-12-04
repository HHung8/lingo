import { useState } from "react";
import { buildQuestion, GameWord, Question, Variant } from "../game/gameData";
// import { buildQuestion, type GameWord, type Question, type Variant } from "../../game/gameData";

type Props = {
  words: GameWord[]; // từ đến hạn, đã sắp xếp từ trễ nhất
  pool: GameWord[];
  onRight: (id: string) => void;
  onWrong: (id: string) => void;
  onFinish: (result: { xp: number; correct: number; total: number }) => void;
};

const MAX = 10;
const HINT: Record<Variant, string> = {
  meaning: "Chọn nghĩa đúng của từ",
  reading: "Chọn cách đọc đúng của từ",
  reverse: "Chọn từ tiếng Nhật đúng với nghĩa",
};

function pickVariant(w: GameWord): Variant {
  const list: Variant[] = w.reading !== w.word ? ["meaning", "reading", "reverse"] : ["meaning", "reverse"];
  return list[Math.floor(Math.random() * list.length)];
}

export default function ReviewGame({ words, pool, onRight, onWrong, onFinish }: Props) {
  const [items] = useState<{ variant: Variant; question: Question }[]>(() =>
    words.slice(0, MAX).map((w) => {
      const variant = pickVariant(w);
      return { variant, question: buildQuestion(variant, pool, w) };
    }),
  );
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const item = items[index];

  if (!item) return <p className="text-sm text-[var(--mut)]">Hôm nay không còn từ nào cần ôn.</p>;
  const { variant, question } = item;

  const choose = (value: string) => {
    if (picked !== null) return;
    setPicked(value);
    if (value === question.answer) {
      setCorrect((n) => n + 1);
      onRight(question.word.id);
    } else {
      onWrong(question.word.id);
    }
  };

  const next = () => {
    if (index + 1 >= items.length) {
      const bonus = correct === items.length ? 10 : 0;
      onFinish({ xp: correct * 5 + bonus, correct, total: items.length });
      return;
    }
    setIndex((n) => n + 1);
    setPicked(null);
  };

  const w = question.word;
  return (
    <div className="grid gap-4">
      <p className="text-sm text-[var(--mut)]">
        Ôn tập · Từ {index + 1}/{items.length} · Đúng {correct}
      </p>
      <p className="text-sm text-[var(--mut)]">{HINT[variant]}</p>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6 text-center">
        <p className={variant === "reverse" ? "text-2xl font-bold" : "text-4xl font-bold"}>{question.prompt}</p>
        {question.promptSub && <p className="mt-2 text-lg text-[var(--mut)]">{question.promptSub}</p>}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {question.options.map((option) => {
          const isAnswer = option.value === question.answer;
          const state =
            picked === null
              ? "border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"
              : isAnswer
                ? "border-green-600 bg-green-50 text-green-800"
                : option.value === picked
                  ? "border-[var(--bad)] bg-[var(--badbg)]"
                  : "border-[var(--line)] bg-[var(--card)] opacity-50";
          return (
            <button
              key={option.value}
              type="button"
              disabled={picked !== null}
              onClick={() => choose(option.value)}
              className={`rounded-2xl border-2 p-4 text-left font-bold transition-colors ${state}`}
            >
              {option.value}
              {option.sub && <span className="block text-sm font-normal text-[var(--mut)]">{option.sub}</span>}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-bold">
            {picked === question.answer ? "Chính xác! +5 XP · " : "Chưa đúng · "}
            {w.word}
            {w.reading !== w.word ? `（${w.reading}）` : ""}: {w.meaning}
          </p>
          <button type="button" onClick={next} className="shrink-0 rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white">
            {index + 1 >= items.length ? "Xem kết quả" : "Từ tiếp"}
          </button>
        </div>
      )}
    </div>
  );
}