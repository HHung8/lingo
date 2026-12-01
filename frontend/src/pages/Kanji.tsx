import { lazy, Suspense, useMemo, useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import Head from "../components/Head";
import KanjiStrokeAnimation from "../components/KanjiStrokeAnimation";
import { getKanjiForLevel, type KanjiEntry } from "../data/jlpt/kanji";
import { KANJI_STROKE_PATHS } from "../data/jlpt/kanjiStrokePaths";
import type { JlptLevel } from "../types";
import { useLang } from "../useLang";

type QuizQuestion = { entry: KanjiEntry; answers: string[] };

const JLPT_LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];
const N4KanjiStrokeAnimation = lazy(() => import("../components/N4KanjiStrokeAnimation"));

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("vi");
}

function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function createQuiz(entries: KanjiEntry[]): QuizQuestion[] {
  return shuffle(entries).slice(0, 10).map((entry) => {
    const distractors = [...new Set(entries
      .filter((candidate) => candidate.kanji !== entry.kanji && candidate.meaning !== entry.meaning)
      .map((candidate) => candidate.meaning))];
    return {
      entry,
      answers: shuffle([entry.meaning, ...shuffle(distractors).slice(0, 3)]),
    };
  });
}

export default function Kanji() {
  const { level: levelParam } = useParams();
  const meta = useLang();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isCardsRoute = pathname.startsWith("/ja/cards");
  const level = JLPT_LEVELS.find((item) => item === levelParam) ?? null;
  const entries = level ? getKanjiForLevel(level) : [];
  const [search, setSearch] = useState("");
  const [quizMode, setQuizMode] = useState(false);
  const [activeStrokeKanji, setActiveStrokeKanji] = useState<string | null>(null);

  const visibleEntries = useMemo(() => {
    const query = normalize(search.trim());
    return entries.filter((entry) => {
      if (!query) return true;
      return normalize([
        entry.kanji,
        ...entry.onyomi,
        ...entry.kunyomi,
        entry.meaning,
        entry.hanViet,
        entry.exampleWord,
        entry.exampleReading,
        entry.exampleMeaning,
      ].join(" ")).includes(query);
    });
  }, [entries, search]);

  if (meta.code !== "ja") return <Navigate to={`/${meta.code}/path`} replace />;
  if (!level && !levelParam && isCardsRoute) {
    return (
      <>
        <Head title="Kanji theo cấp độ JLPT" sub="Chọn cấp độ để tra cứu Kanji và làm bài kiểm tra." />
        <div className="grid gap-3">
          {JLPT_LEVELS.map((item) => (
            <Link
              key={item}
              to={`/ja/cards/${item}`}
              className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:px-5"
            >
              <div>
                <b className="text-base">JLPT {item}</b>
                <p className="mt-1 text-sm text-[var(--mut)]">
                  {getKanjiForLevel(item).length
                    ? `${getKanjiForLevel(item).length} chữ · Có dữ liệu tra cứu và kiểm tra`
                    : "Dữ liệu đang được bổ sung"}
                </p>
              </div>
              <span className="text-lg font-bold text-[var(--acc)]" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </>
    );
  }
  if (!level) return <Navigate to={isCardsRoute ? "/ja/cards" : "/ja/path"} replace />;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link to={isCardsRoute ? "/ja/cards" : `/ja/path/jlpt/${level}`} className="font-bold text-[var(--acc)]">
          {isCardsRoute ? "← Tất cả cấp độ Kanji" : `← Lộ trình JLPT ${level}`}
        </Link>
        <label className="flex items-center gap-2 text-sm font-semibold">
          Cấp độ
          <select
            value={level}
            onChange={(event) => navigate(
              isCardsRoute
                ? `/ja/cards/${event.target.value}`
                : `/ja/path/jlpt/${event.target.value}/kanji`,
            )}
            className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3"
          >
            {JLPT_LEVELS.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <Head
        title={`Kanji JLPT ${level}`}
        sub={entries.length
          ? `${entries.length} chữ Kanji · Tìm kiếm, xem cách viết và tự kiểm tra`
          : `Dữ liệu Kanji ${level} đang được bổ sung.`}
      />
      {entries.length > 0 && (
        <p className="mb-4 text-sm text-[var(--mut)]">
          Danh sách tham khảo JLPT {level}; JLPT không ban hành một danh sách Kanji chính thức duy nhất.
        </p>
      )}

      {entries.length === 0 ? (
        <div className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">
          Chưa có dữ liệu Kanji cho JLPT {level}. Hiện đã có danh sách N5 và N4.
        </div>
      ) : quizMode ? (
        <KanjiQuiz entries={entries} onExit={() => setQuizMode(false)} />
      ) : (
        <section className="grid gap-4" aria-label={`Danh sách Kanji ${level}`}>
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <label className="grid gap-1 text-sm font-semibold">
              Tìm Kanji, cách đọc hoặc nghĩa
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Ví dụ: 日, ニチ, ひ, mặt trời"
                className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 font-normal"
              />
            </label>
            <button
              type="button"
              onClick={() => setQuizMode(true)}
              className="min-h-11 self-end rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-4 font-bold text-[var(--onacc)] hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
            >
              Kiểm tra {level}
            </button>
          </div>

          <p className="text-sm text-[var(--mut)]" aria-live="polite">
            Hiển thị {visibleEntries.length} / {entries.length} chữ.
          </p>

          {visibleEntries.length === 0 ? (
            <p className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">Không tìm thấy Kanji phù hợp.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {visibleEntries.map((entry) => (
                  <article key={entry.kanji} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5">
                    <div className="flex items-start gap-4">
                      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-[var(--bg)] font-[var(--disp)] text-4xl font-bold text-[var(--acc)]" lang="ja">
                        {entry.kanji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h2 className="text-lg font-bold">{entry.meaning}</h2>
                        <p className="mt-1 text-sm"><b>Âm Hán-Việt:</b> {entry.hanViet}</p>
                        <p className="mt-1 text-sm"><b>On'yomi:</b> {entry.onyomi.join("、") || "—"}</p>
                        <p className="text-sm"><b>Kun'yomi:</b> {entry.kunyomi.join("、") || "—"}</p>
                      </div>
                    </div>
                    <div className="mt-4 border-t border-[var(--line)] pt-3">
                      <p className="font-[var(--disp)] text-lg" lang="ja">{entry.exampleWord}（{entry.exampleReading}）</p>
                      <p className="text-sm text-[var(--mut)]">{entry.exampleMeaning}</p>
                      {entry.exampleSentence && (
                        <>
                          <p className="mt-2 font-[var(--disp)] text-base" lang="ja">{entry.exampleSentence}</p>
                          <p className="text-sm text-[var(--mut)]">{entry.sentenceTranslation}</p>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-expanded={activeStrokeKanji === entry.kanji}
                      onClick={() => setActiveStrokeKanji((active) => active === entry.kanji ? null : entry.kanji)}
                      className="mt-3 min-h-10 rounded-lg border border-[var(--acc)] px-3 text-sm font-bold text-[var(--acc)] hover:bg-[var(--bg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
                    >
                      {activeStrokeKanji === entry.kanji ? "Ẩn cách viết" : "Xem cách viết"}
                    </button>
                    {activeStrokeKanji === entry.kanji && (
                      level === "N4" ? (
                        <Suspense fallback={<p className="mt-4 text-sm text-[var(--mut)]" role="status">Đang tải dữ liệu nét viết…</p>}>
                          <N4KanjiStrokeAnimation key={entry.kanji} kanji={entry.kanji} />
                        </Suspense>
                      ) : (
                        <KanjiStrokeAnimation
                          key={entry.kanji}
                          kanji={entry.kanji}
                          paths={KANJI_STROKE_PATHS[entry.kanji]}
                        />
                      )
                    )}
                  </article>
              ))}
            </div>
          )}
          <p className="text-xs text-[var(--mut)]">
            Dữ liệu thứ tự nét:{" "}
            <a href="https://kanjivg.tagaini.net/" target="_blank" rel="noreferrer" className="underline">KanjiVG</a>
            {" "}của Ulrich Apel, theo giấy phép{" "}
            <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer" className="underline">CC BY-SA 3.0</a>.
            Các nét được hiển thị lần lượt thành hoạt ảnh.
            {level === "N4" && (
              <>
                {" "}Danh sách và cách đọc N4 tham khảo{" "}
                <a href="https://kanjiapi.dev/" target="_blank" rel="noreferrer" className="underline">KanjiAPI.dev / KANJIDIC2</a>
                {" "}theo CC BY-SA 4.0; âm Hán-Việt tham khảo{" "}
                <a href="https://www.unicode.org/Public/UNIDATA/Unihan.zip" target="_blank" rel="noreferrer" className="underline">Unicode Unihan</a>.
              </>
            )}
          </p>
        </section>
      )}
    </>
  );
}

function KanjiQuiz({ entries, onExit }: { entries: KanjiEntry[]; onExit: () => void }) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => createQuiz(entries));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const question = questions[questionIndex];

  const restart = () => {
    setQuestions(createQuiz(entries));
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
  };

  if (!question) {
    return (
      <section className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 sm:p-7" aria-live="polite">
        <h2 className="text-xl font-bold">Hoàn thành bài kiểm tra</h2>
        <p className="mt-3 text-3xl font-extrabold text-[var(--acc)]">{score} / {questions.length}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={restart}
            className="min-h-11 rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] hover:opacity-90"
          >
            Làm lại
          </button>
          <button
            type="button"
            onClick={onExit}
            className="min-h-11 rounded-xl border border-[var(--line)] px-5 font-bold hover:border-[var(--acc)]"
          >
            Về danh sách Kanji
          </button>
        </div>
      </section>
    );
  }

  const answered = selectedAnswer !== null;
  const correct = selectedAnswer === question.entry.meaning;

  return (
    <section className="grid gap-4" aria-label="Bài kiểm tra Kanji">
      <div className="flex items-center justify-between text-sm text-[var(--mut)]">
        <span>Câu {questionIndex + 1} / {questions.length}</span>
        <span>Điểm: {score}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[var(--line)]" role="progressbar" aria-label="Tiến độ kiểm tra" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={questionIndex}>
        <div className="h-full bg-[var(--acc)] transition-[width] motion-reduce:transition-none" style={{ width: `${Math.round((questionIndex / questions.length) * 100)}%` }} />
      </div>
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 text-center">
        <p className="text-sm text-[var(--mut)]">Chọn nghĩa tiếng Việt</p>
        <p className="mt-2 font-[var(--disp)] text-7xl font-extrabold text-[var(--acc)]" lang="ja">{question.entry.kanji}</p>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {question.answers.map((answer) => {
          const isCorrect = answer === question.entry.meaning;
          const isSelected = answer === selectedAnswer;
          const stateClass = !answered
            ? "border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"
            : isCorrect
              ? "border-[var(--ok)] bg-[var(--okbg)]"
              : isSelected
                ? "border-[var(--bad)] bg-[var(--badbg)]"
                : "border-[var(--line)] bg-[var(--card)]";
          return (
            <button
              key={answer}
              type="button"
              disabled={answered}
              onClick={() => {
                setSelectedAnswer(answer);
                if (isCorrect) setScore((current) => current + 1);
              }}
              className={`min-h-12 rounded-xl border px-4 py-3 text-left font-semibold ${stateClass} disabled:cursor-default`}
            >
              {answer}
            </button>
          );
        })}
      </div>
      {answered && (
        <>
          <p className={`rounded-xl p-3 text-sm ${correct ? "bg-[var(--okbg)] text-[var(--ok)]" : "bg-[var(--badbg)] text-[var(--bad)]"}`} role="status">
            {correct ? "Chính xác!" : `Chưa đúng. ${question.entry.kanji} có nghĩa là “${question.entry.meaning}”.`}
            <span className="mt-1 block text-[var(--ink)]">On: {question.entry.onyomi.join("、") || "—"} · Kun: {question.entry.kunyomi.join("、") || "—"}</span>
          </p>
          <button
            type="button"
            onClick={() => setQuestionIndex((current) => current + 1)}
            className="min-h-11 justify-self-start rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] hover:opacity-90"
          >
            {questionIndex === questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo"}
          </button>
        </>
      )}
      {!answered && (
        <button
          type="button"
          onClick={onExit}
          className="min-h-11 justify-self-start rounded-xl border border-[var(--line)] px-5 font-bold hover:border-[var(--acc)]"
        >
          Thoát bài kiểm tra
        </button>
      )}
    </section>
  );
}
