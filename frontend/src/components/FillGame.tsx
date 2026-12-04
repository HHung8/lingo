import { useState } from "react";
// import { shuffle } from "../../game/gameData";
// import { PARTICLES, pickSession, type GameSentence } from "../../game/sentenceData";
import UnitsView from "./UnitsView";
import {type GameSentence, PARTICLES, pickSession } from "../game/sentenceData";
import { shuffle } from "../game/gameData";

type Props = {
  sentences: GameSentence[];
  weak: Record<string, number>;
  onRight: (id: string) => void;
  onWrong: (id: string) => void;
  onFinish: (result: { xp: number; correct: number; total: number }) => void;
};

type Question = { sentence: GameSentence; blank: number; answer: string; options: string[] };

const ROUNDS = 6;
const AMBIGUOUS = ["は", "が", "も"]; // dễ cùng đúng, không đặt làm đáp án nhiễu của nhau

function buildQuestion(sentence: GameSentence): Question {
  const candidates = sentence.chunks.flatMap((c, i) => (c.particle ? [i] : []));
  const blank = candidates[Math.floor(Math.random() * candidates.length)];
  const answer = sentence.chunks[blank].particle as string;
  const banned = AMBIGUOUS.includes(answer) ? AMBIGUOUS : [answer];
  const distractors = shuffle(PARTICLES.filter((p) => !banned.includes(p) && p !== answer)).slice(0, 3);
  return { sentence, blank, answer, options: shuffle([answer, ...distractors]) };
}

export default function FillGame({ sentences, weak, onRight, onWrong, onFinish }: Props) {
  const [questions] = useState(() => pickSession(sentences, weak, ROUNDS).map(buildQuestion));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);

  const q = questions[index];

  const choose = (option: string) => {
    if (picked !== null) return;
    setPicked(option);
    if (option === q.answer) {
      setCorrect((n) => n + 1);
      onRight(q.sentence.id);
    } else {
      onWrong(q.sentence.id);
    }
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      const bonus = correct === questions.length ? 10 : 0;
      onFinish({ xp: correct * 5 + bonus, correct, total: questions.length });
      return;
    }
    setIndex((n) => n + 1);
    setPicked(null);
  };

  const blankState =
    picked === null ? "border-[var(--acc)] text-transparent" : picked === q.answer ? "border-green-600 text-green-700" : "border-[var(--bad)] text-[var(--bad)]";

  return (
    <div className="grid gap-4">
      <p className="text-sm text-[var(--mut)]">
        Chọn trợ từ đúng cho chỗ trống · Câu {index + 1}/{questions.length} · Đúng {correct}
      </p>

      <p className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5 text-xl leading-[2.4]">
        {q.sentence.chunks.map((chunk, i) => {
          if (i !== q.blank) return <UnitsView key={i} units={chunk.units} />;
          return (
            <span key={i}>
              <UnitsView units={chunk.units.slice(0, -1)} />
              <span className={`mx-0.5 inline-block min-w-8 border-b-2 text-center font-bold ${blankState}`}>
                {picked ?? "＿"}
              </span>
            </span>
          );
        })}
        。
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {q.options.map((option) => {
          const state =
            picked === null
              ? "border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"
              : option === q.answer
                ? "border-green-600 bg-green-50 text-green-800"
                : option === picked
                  ? "border-[var(--bad)] bg-[var(--badbg)]"
                  : "border-[var(--line)] bg-[var(--card)] opacity-50";
          return (
            <button
              key={option}
              type="button"
              disabled={picked !== null}
              onClick={() => choose(option)}
              className={`rounded-2xl border-2 p-4 text-2xl font-bold transition-colors ${state}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-bold">{picked === q.answer ? "Chính xác! +5 XP" : `Đáp án đúng: ${q.answer}`}</p>
          <button type="button" onClick={next} className="rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white">
            {index + 1 >= questions.length ? "Xem kết quả" : "Câu tiếp"}
          </button>
        </div>
      )}
    </div>
  );
}