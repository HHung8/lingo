import { Link, Navigate, useParams } from "react-router-dom";
import Head from "../components/Head";
import { getVocabularyWords } from "../data/jlpt/vocabulary";
import type { JlptLevel, JlptSectionCategory } from "../types";
import { useLang } from "../useLang";

const JLPT_LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];
// const N4_LESSONS = Array.from({ length: 25 }, (_, index) => index + 26);
const getSections = (level: JlptLevel): { category: JlptSectionCategory; title: string; description: string }[] => [
  { category: "vocabulary", title: "Từ vựng", description: "Học từ theo từng bài" },
  { category: "grammar", title: "Ngữ pháp", description: `Các điểm ngữ pháp ${level}` },
  { category: "reading", title: "Bài đọc", description: "Luyện đọc hiểu" },
  { category: "listening", title: "Bài nghe", description: "Luyện nghe tiếng Nhật" },
  { category: "exercises", title: "Bài tập", description: "Ôn tập và thực hành" },
];

export default function JlptLevelPath() {
  const { level: levelParam } = useParams();
  const meta = useLang();
  const level = JLPT_LEVELS.find((item) => item === levelParam) ?? null;

  if (meta.code !== "ja") return <Navigate to={`/${meta.code}/path`} replace />;
  if (!level) return <Navigate to="/ja/path" replace />;

  if (level === "N5" || level === "N4") {
    return (
      <>
        <Link to="/ja/path" className="mb-4 inline-block font-bold text-[var(--acc)]">
          ← Tất cả cấp độ JLPT
        </Link>
        <Head title={`Lộ trình JLPT ${level}`} sub="Chọn một mục để xem riêng danh sách bài học." />
        <div className="grid gap-3 sm:grid-cols-2">
          {getSections(level).map(({ category, title, description }) => (
            <Link
              key={category}
              to={`/ja/path/jlpt/${level}/section/${category}`}
              className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:px-5"
            >
              <div>
                <b className="text-base">{title}</b>
                <p className="mt-1 text-sm text-[var(--mut)]">{description}</p>
              </div>
              <span className="text-lg font-bold text-[var(--acc)]" aria-hidden="true">→</span>
            </Link>
          ))}
          <Link
            to={`/ja/path/jlpt/${level}/games`}
            className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-[var(--acc)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:bg-[var(--bg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:px-5"
          >
            <div>
              <b className="text-base">🎮 Trò chơi</b>
              <p className="mt-1 text-sm text-[var(--mut)]">Ghép cặp, đua 60 giây, nhận XP mỗi ngày</p>
            </div>
            <span className="text-lg font-bold text-[var(--acc)]" aria-hidden="true">→</span>
          </Link>
        </div>
      </>
    );
  }
  <Link
    to={`/ja/path/jlpt/${level}/games`}
    className="mt-3 flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)]"
  >
    <div>
      <b className="text-base">🎮 Trò chơi</b>
      <p className="mt-1 text-sm text-[var(--mut)]">Ghép cặp, đua 60 giây, nhận XP</p>
    </div>
    <span className="text-lg font-bold text-[var(--acc)]" aria-hidden="true">→</span>
  </Link>

  const words = getVocabularyWords(level);
  const wordCounts = new Map<number, number>();
  for (const word of words) {
    wordCounts.set(word.lessonNumber, (wordCounts.get(word.lessonNumber) ?? 0) + 1);
  }
  // const lessonNumbers = level === "N4" ? N4_LESSONS : [...wordCounts.keys()].sort((a, b) => a - b);
  const lessonNumbers = [...wordCounts.keys()].sort((a, b) => a - b);

  return (
    <>
      <div className="mb-4">
        <Link to="/ja/path" className="font-bold text-[var(--acc)]">← Tất cả cấp độ JLPT</Link>
      </div>
      <Head
        title={`Lộ trình JLPT ${level}`}
        sub="Chọn bài học để xem nội dung từ vựng của cấp độ này."
      />

      {lessonNumbers.length === 0 ? (
        <div className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">
          <p>{level} chưa có bài học trong dữ liệu của ứng dụng.</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {lessonNumbers.map((lesson) => {
            const count = wordCounts.get(lesson) ?? 0;
            return (
              <Link
                key={lesson}
                to={`/ja/path/jlpt/${level}/lesson/${lesson}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
              >
                <div>
                  <b className="text-base">Bài {lesson}</b>
                  <p className="mt-1 text-sm text-[var(--mut)]">
                    {count === 0 ? "Chưa có từ vựng" : `${count} từ vựng`}
                  </p>
                </div>
                <span className="text-lg font-bold text-[var(--acc)]" aria-hidden="true">→</span>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
