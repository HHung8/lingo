import { useEffect, useRef, useState } from "react";
// import { buildQuestion, pickWeighted, type GameWord, type Question, type Variant } from "../../game/gameData";
import { buildQuestion, pickWeighted, type GameWord, type Question, type Variant } from "../game/gameData";

type Props = {
  variant: Variant;
  words: GameWord[];          // từ trong phạm vi đang chơi
  pool: GameWord[];           // toàn bộ từ của cấp độ, để lấy đáp án nhiễu
  weak: Record<string, number>;
  onRight: (id: string) => void;
  onWrong: (id: string) => void;
  onFinish: (result: { xp: number; correct: number; total: number; bestCombo: number }) => void;
};

const DURATION = 60;
const HINT: Record<Variant, string> = {
  meaning: "Chọn nghĩa đúng của từ",
  reading: "Chọn cách đọc đúng của từ",
  reverse: "Chọn từ tiếng Nhật đúng với nghĩa",
};

export default function RaceGame({ variant, words, pool, weak, onRight, onWrong, onFinish }: Props) {
  const weakRef = useRef(weak);
  const makeQuestion = (lastId: string | null): Question =>
    buildQuestion(variant, pool, pickWeighted(words, weakRef.current, lastId));

  const [question, setQuestion] = useState<Question>(() => makeQuestion(null));
  const [timeLeft, setTimeLeft] = useState(DURATION);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const nextTimer = useRef<number | undefined>(undefined);
  const finished = useRef(false);

  useEffect(() => () => window.clearTimeout(nextTimer.current), []);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const t = window.setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [timeLeft]);

  useEffect(() => {
    if (timeLeft === 0 && !finished.current) {
      finished.current = true;
      window.clearTimeout(nextTimer.current);
      onFinish({ xp: Math.round(score / 5), correct, total, bestCombo });
    }
  }, [timeLeft, score, correct, total, bestCombo, onFinish]);

  const choose = (value: string) => {
    if (picked !== null || timeLeft <= 0) return;
    const right = value === question.answer;
    setPicked(value);
    setTotal((n) => n + 1);
    if (right) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setCorrect((n) => n + 1);
      setScore((s) => s + 10 + (nextCombo >= 3 ? 5 : 0)); // thưởng chuỗi đúng, không thưởng tốc độ
      onRight(question.word.id);
    } else {
      setCombo(0);
      onWrong(question.word.id);
    }
    nextTimer.current = window.setTimeout(() => {
      setQuestion(makeQuestion(question.word.id));
      setPicked(null);
    }, right ? 400 : 1000);
  };

  if (pool.length < 4 || words.length < 1) {
    return <p className="text-sm text-[var(--mut)]">Chưa đủ từ vựng để chơi chế độ này.</p>;
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between text-sm font-bold">
        <span className={timeLeft <= 10 ? "text-[var(--bad)]" : "text-[var(--acc)]"}>⏱ {timeLeft}s</span>
        <span>Điểm {score}</span>
        <span>{combo >= 3 ? `🔥 x${combo}` : `Chuỗi ${combo}`}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[var(--line)]">
        <div className="h-full bg-[var(--acc)] transition-all duration-1000 ease-linear" style={{ width: `${(timeLeft / DURATION) * 100}%` }} />
      </div>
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
    </div>
  );
}