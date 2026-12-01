import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Head from "../components/Head";
import VocabularyFlashcards from "../components/VocabularyFlashcards";
import { getVocabularyWords } from "../data/jlpt/vocabulary";
import type { JlptLevel, VocabularyWord } from "../types";
import { useLang } from "../useLang";

const JLPT_LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];

export default function Vocabulary() {
  const { level: levelParam, lesson: lessonParam } = useParams();
  const meta = useLang();
  const level = JLPT_LEVELS.find((item) => item === levelParam) ?? null;
  const lessonNumber = Number(lessonParam);
  const validLesson = Number.isSafeInteger(lessonNumber) && lessonNumber > 0 && lessonNumber <= 2147483647;
  const words: VocabularyWord[] = level && validLesson ? getVocabularyWords(level, lessonNumber) : [];
  const [speechMessage, setSpeechMessage] = useState("");
  const [flashcards, setFlashcards] = useState(false);

  useEffect(() => () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const speakWord = (word: string) => {
    setSpeechMessage("");
    if (!("speechSynthesis" in window)) {
      setSpeechMessage("Trình duyệt này không hỗ trợ phát âm tự động.");
      return;
    }

    const synthesis = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "ja-JP";
    utterance.rate = 0.85;

    const japaneseVoice = synthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith("ja"));
    if (japaneseVoice) utterance.voice = japaneseVoice;
    else setSpeechMessage("Thiết bị chưa có voice tiếng Nhật; hãy cài thêm giọng Japanese nếu âm đọc không chính xác.");
    utterance.onerror = (event) => {
      if (event.error !== "canceled" && event.error !== "interrupted") {
        setSpeechMessage("Không phát được âm thanh. Hãy kiểm tra thiết bị có voice tiếng Nhật.");
      }
    };

    synthesis.cancel();
    synthesis.speak(utterance);
  };

  if (meta.code !== "ja") return <Navigate to={`/${meta.code}/path`} replace />;
  if (!level || !validLesson) return <Navigate to="/ja/path" replace />;

  return (
    <>
      <Link to={`/ja/path/jlpt/${level}`} className="mb-4 inline-block font-bold text-[var(--acc)]">
        ← Quay lại lộ trình {level}
      </Link>
      <Head
        title={`JLPT ${level} · Bài ${lessonNumber}`}
        sub="Từ vựng trong bài học này."
      />

      {words.length === 0 ? (
        <div className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">
          <p>Bài này chưa có từ vựng trong dữ liệu của ứng dụng.</p>
        </div>
      ) : (
        <section aria-label={`Từ vựng ${level} bài ${lessonNumber}`} className="grid gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">{level} · Bài {lessonNumber} · {words.length} từ</h2>
            <button
              type="button"
              aria-pressed={flashcards}
              onClick={() => setFlashcards((active) => !active)}
              className="min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-4 font-bold text-[var(--onacc)] transition-opacity motion-reduce:transition-none hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
            >
              {flashcards ? "Xem danh sách" : "Luyện flashcard"}
            </button>
          </div>
          {speechMessage && <p className="text-sm text-[var(--bad)]" role="status">{speechMessage}</p>}
          {flashcards ? (
            <VocabularyFlashcards
              key={`${level}-${lessonNumber}`}
              words={words}
              onSpeak={speakWord}
              onExit={() => setFlashcards(false)}
            />
          ) : (
            words.map((item, index) => (
              <article key={item.id} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--bg)] text-sm font-bold text-[var(--mut)]">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-[var(--disp)] text-2xl font-bold">{item.word}</h3>
                    {item.reading && <p className="text-sm text-[var(--mut)]">{item.reading}</p>}
                    <p className="mt-2 font-semibold">{item.meaning}</p>
                    {item.example && <p className="mt-3 font-[var(--disp)] text-lg">{item.example}</p>}
                    {item.translation && <p className="text-sm text-[var(--mut)]">{item.translation}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakWord(item.word)}
                    aria-label={`Nghe phát âm từ ${item.word}`}
                    className="min-h-10 shrink-0 cursor-pointer rounded-lg border border-[var(--acc)] px-3 text-sm font-bold text-[var(--acc)] hover:bg-[var(--bg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
                  >
                    Nghe
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      )}
    </>
  );
}
