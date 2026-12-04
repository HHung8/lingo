import { useMemo, useState } from "react";
import { GameSentence, pickSession } from "../game/sentenceData";
import { shuffle } from "../game/gameData";
import UnitsView from "./UnitsView";

        // import { shuffle } from "../../game/gameData";
        // import { pickSession, type GameSentence } from "../../game/sentenceData";
        // import UnitsView from "./UnitsView";

type Props = {
  sentences: GameSentence[];
  weak: Record<string, number>;
  onRight: (id: string) => void;
  onWrong: (id: string) => void;
  onFinish: (result: { xp: number; correct: number; total: number }) => void;
};

const ROUNDS = 5;

function shuffledOrder(count: number): number[] {
  const original = Array.from({ length: count }, (_, i) => i);
  for (let t = 0; t < 10; t++) {
    const s = shuffle(original);
    if (s.some((v, i) => v !== i)) return s;
  }
  return original;
}

export default function ReorderGame({ sentences, weak, onRight, onWrong, onFinish }: Props) {
  const [session] = useState(() => pickSession(sentences, weak, ROUNDS));
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<number[]>([]);
  const [result, setResult] = useState<"right" | "wrong" | null>(null);
  const [correct, setCorrect] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const current = session[index];
  const order = useMemo(() => shuffledOrder(current.chunks.length), [current]);
  const pool = order.filter((i) => !answer.includes(i));

  const check = () => {
    const built = answer.map((i) => current.chunks[i].units.map((u) => u.text).join("")).join("");
    if (built === current.plain) {
      setResult("right");
      setCorrect((n) => n + 1);
      onRight(current.id);
    } else {
      setResult("wrong");
      onWrong(current.id);
    }
  };

  const next = () => {
    if (index + 1 >= session.length) {
      onFinish({ xp: correct * 10, correct, total: session.length });
      return;
    }
    setIndex((n) => n + 1);
    setAnswer([]);
    setResult(null);
    setShowHint(false);
  };

  const tile = "rounded-xl border-2 px-3 py-2 text-lg leading-[2.2] transition-colors";

  return (
    <div className="grid gap-4">
      <p className="text-sm text-[var(--mut)]">
        Xếp các cụm thành câu đúng · Câu {index + 1}/{session.length} · Đúng {correct}
      </p>

      <div className="flex min-h-20 flex-wrap items-center gap-2 rounded-2xl border border-dashed border-[var(--line)] bg-[var(--bg)] p-3">
        {answer.length === 0 && <span className="text-sm text-[var(--mut)]">Bấm các cụm bên dưới để xếp vào đây</span>}
        {answer.map((i) => (
          <button
            key={i}
            type="button"
            disabled={result !== null}
            onClick={() => setAnswer((a) => a.filter((x) => x !== i))}
            className={`${tile} border-[var(--acc)] bg-[var(--card)]`}
          >
            <UnitsView units={current.chunks[i].units} />
          </button>
        ))}
        <span className="text-lg">。</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {pool.map((i) => (
          <button
            key={i}
            type="button"
            disabled={result !== null}
            onClick={() => setAnswer((a) => [...a, i])}
            className={`${tile} border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]`}
          >
            <UnitsView units={current.chunks[i].units} />
          </button>
        ))}
      </div>

      {current.hint && (
        <div>
          <button type="button" onClick={() => setShowHint((v) => !v)} className="text-sm font-bold text-[var(--acc)]">
            {showHint ? "Ẩn gợi ý" : "Gợi ý nghĩa"}
          </button>
          {showHint && <p className="mt-1 text-sm text-[var(--mut)]">Nghĩa cả đoạn: {current.hint}</p>}
        </div>
      )}

      {result && (
        <div
          className={`rounded-xl p-4 text-sm ${result === "right" ? "bg-green-50 text-green-800" : "bg-[var(--badbg)] text-[var(--bad)]"}`}
          role="status"
        >
          <p className="font-bold">{result === "right" ? "Chính xác! +10 XP" : "Chưa đúng. Đáp án:"}</p>
          {result === "wrong" && <p className="mt-1 text-lg leading-[2.2]">{current.chunks.map((c, i) => <UnitsView key={i} units={c.units} />)}。</p>}
        </div>
      )}

      <div className="flex gap-3">
        {result === null ? (
          <>
            <button
              type="button"
              disabled={answer.length !== current.chunks.length}
              onClick={check}
              className="rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white disabled:opacity-40"
            >
              Kiểm tra
            </button>
            <button type="button" onClick={() => setAnswer([])} className="rounded-xl border border-[var(--line)] px-5 py-2 font-bold">
              Làm lại
            </button>
          </>
        ) : (
          <button type="button" onClick={next} className="rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white">
            {index + 1 >= session.length ? "Xem kết quả" : "Câu tiếp"}
          </button>
        )}
      </div>
    </div>
  );
}