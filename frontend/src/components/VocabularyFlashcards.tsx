import { useState } from "react";
import type { VocabularyWord } from "../types";

interface VocabularyFlashcardsProps {
  words: VocabularyWord[];
  onSpeak: (word: string) => void;
  onExit: () => void;
}

export default function VocabularyFlashcards({ words, onSpeak, onExit }: VocabularyFlashcardsProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [again, setAgain] = useState(0);
  const [finished, setFinished] = useState(false);
  const current = words[index];

  const rateCard = (remembered: boolean) => {
    setKnown((count) => count + (remembered ? 1 : 0));
    setAgain((count) => count + (remembered ? 0 : 1));
    if (index === words.length - 1) {
      setFinished(true);
    } else {
      setIndex((currentIndex) => currentIndex + 1);
    }
    setFlipped(false);
  };

  const restart = () => {
    setIndex(0);
    setFlipped(false);
    setKnown(0);
    setAgain(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <section className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 sm:p-7" aria-live="polite">
        <h3 className="text-xl font-bold">Hoàn thành bộ flashcard!</h3>
        <p className="mt-3 text-[var(--mut)]">Đã nhớ: {known} · Cần ôn lại: {again}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={restart}
            className="min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
          >
            Ôn lại từ đầu
          </button>
          <button
            type="button"
            onClick={onExit}
            className="min-h-11 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 font-bold hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
          >
            Về danh sách từ
          </button>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Flashcard từ vựng" className="grid gap-4">
      <div className="flex items-center justify-between gap-3 text-sm text-[var(--mut)]">
        <span aria-live="polite">Thẻ {index + 1} / {words.length}</span>
        <span>Đã nhớ {known} · Ôn lại {again}</span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-[var(--line)]"
        role="progressbar"
        aria-label="Tiến độ flashcard"
        aria-valuemin={0}
        aria-valuemax={words.length}
        aria-valuenow={index + 1}
      >
        <div
          className="h-full rounded-full bg-[var(--acc)] transition-[width] motion-reduce:transition-none"
          style={{ width: `${Math.round(((index + 1) / words.length) * 100)}%` }}
        />
      </div>
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={flipped ? "Ẩn đáp án" : "Lật thẻ để xem đáp án"}
        onClick={() => setFlipped((value) => !value)}
        className="flex min-h-[300px] w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 text-center shadow-sm transition-colors motion-reduce:transition-none hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:min-h-[360px] sm:p-8"
      >
        {flipped ? (
          <>
            <span className="text-sm text-[var(--mut)]">{current.reading}</span>
            <span className="text-2xl font-bold">{current.meaning}</span>
            {current.example && <span className="mt-2 font-[var(--disp)] text-xl">{current.example}</span>}
            {current.translation && <span className="text-sm text-[var(--mut)]">{current.translation}</span>}
          </>
        ) : (
          <>
            <span className={`max-w-full break-words font-[var(--disp)] font-extrabold leading-tight ${
              current.word.length > 6 ? "text-4xl sm:text-6xl" : "text-6xl sm:text-8xl"
            }`}>
              {current.word}
            </span>
            <span className="text-sm text-[var(--mut)]">Chạm để lật thẻ</span>
          </>
        )}
      </button>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => onSpeak(current.word)}
          aria-label={`Nghe phát âm từ ${current.word}`}
          className="min-h-10 cursor-pointer rounded-lg border border-[var(--acc)] px-4 text-sm font-bold text-[var(--acc)] hover:bg-[var(--bg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
        >
          Nghe phát âm
        </button>
      </div>
      <div className="flex gap-3">
        <button
          type="button"
          disabled={!flipped}
          onClick={() => rateCard(false)}
          className="min-h-12 flex-1 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 font-bold transition-colors motion-reduce:transition-none hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Chưa nhớ
        </button>
        <button
          type="button"
          disabled={!flipped}
          onClick={() => rateCard(true)}
          className="min-h-12 flex-1 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] transition-opacity motion-reduce:transition-none hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Đã nhớ
        </button>
      </div>
    </section>
  );
}
