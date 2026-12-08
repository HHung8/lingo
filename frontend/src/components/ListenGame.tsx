import { useEffect, useState } from "react";
import {makeOptions, type GameWord, type Option } from "../game/gameData";
import { pickSession } from "../game/sentenceData";
import { speak, stopSpeaking } from "../game/speech";
import VoicePicker from "./VoicePicker";    

type Props = {
  words: GameWord[];
  pool: GameWord[];
  weak: Record<string, number>;
  onRight: (id: string) => void;
  onWrong: (id: string) => void;
  onFinish: (result: { xp: number; correct: number; total: number }) => void;
};

type Question = { word: GameWord; options: Option[] };

const ROUNDS = 8;
const spoken = (w: GameWord) => w.reading.split("/")[0].trim(); // "なに / なん" -> "なに"

export default function ListenGame({ words, pool, weak, onRight, onWrong, onFinish }: Props) {
  const [questions] = useState<Question[]>(() =>
    pickSession(words, weak, ROUNDS).map((word) => ({ word, options: makeOptions(pool, word, "word", true) })),
  );
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const q = questions[index];

  useEffect(() => {
    if (q) speak(spoken(q.word));
  }, [q]);
  useEffect(() => () => stopSpeaking(), []);

  if (!q) return <p className="text-sm text-[var(--mut)]">Chưa đủ từ vựng để chơi chế độ này.</p>;

  const choose = (value: string) => {
    if (picked !== null) return;
    setPicked(value);
    if (value === q.word.word) {
      setCorrect((n) => n + 1);
      onRight(q.word.id);
    } else {
      onWrong(q.word.id);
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

  return (
    <div className="grid gap-4">
      <p className="text-sm text-[var(--mut)]">
        Nghe và chọn từ đúng · Câu {index + 1}/{questions.length} · Đúng {correct}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6">
        <button
          type="button"
          onClick={() => speak(spoken(q.word))}
          className="rounded-xl bg-[var(--acc)] px-6 py-3 text-lg font-bold text-white"
        >
          🔊 Nghe
        </button>
        <button
          type="button"
          onClick={() => speak(spoken(q.word), 0.6)}
          className="rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 py-3 font-bold"
        >
          🐢 Nghe chậm
        </button>
      </div>
      <p className="text-xs text-[var(--mut)]">
        Không nghe thấy tiếng? Kiểm tra âm lượng và việc thiết bị đã cài giọng đọc tiếng Nhật.
      </p>
      <VoicePicker />

      <div className="grid gap-3 sm:grid-cols-2">
        {q.options.map((option) => {
          const isAnswer = option.value === q.word.word;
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
              className={`rounded-2xl border-2 p-4 text-left text-xl font-bold transition-colors ${state}`}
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
            {picked === q.word.word ? "Chính xác! +5 XP" : `Đáp án đúng: ${q.word.word}`} · Nghĩa: {q.word.meaning}
          </p>
          <button type="button" onClick={next} className="shrink-0 rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white">
            {index + 1 >= questions.length ? "Xem kết quả" : "Câu tiếp"}
          </button>
        </div>
      )}
    </div>
  );
}