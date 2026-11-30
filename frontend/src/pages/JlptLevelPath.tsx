import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Head from "../components/Head";
import { api } from "../api/client";
import type { JlptLevel, JlptSectionCategory, VocabularyWord } from "../types";
import { useAccount } from "../auth/AccountContext";
import { useLang } from "../useLang";

const JLPT_LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];
const N5_SECTIONS: { category: JlptSectionCategory; title: string; description: string }[] = [
  { category: "vocabulary", title: "Từ vựng", description: "Học từ theo từng bài" },
  { category: "grammar", title: "Ngữ pháp", description: "Các điểm ngữ pháp N5" },
  { category: "reading", title: "Bài đọc", description: "Luyện đọc hiểu" },
  { category: "listening", title: "Bài nghe", description: "Luyện nghe tiếng Nhật" },
  { category: "exercises", title: "Bài tập", description: "Ôn tập và thực hành" },
];

export default function JlptLevelPath() {
  const { level: levelParam } = useParams();
  const meta = useLang();
  const { account } = useAccount();
  const level = JLPT_LEVELS.find((item) => item === levelParam) ?? null;
  const [words, setWords] = useState<VocabularyWord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (meta.code !== "ja" || !level || level === "N5") return;
    let active = true;
    setLoading(true);
    setError("");
    api.getVocabulary(meta.code, level).then((result) => {
      if (active) setWords(result);
    }).catch((reason: unknown) => {
      if (!active) return;
      setWords([]);
      setError(reason instanceof Error ? reason.message : "Không tải được danh sách bài học.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [level, meta.code]);

  if (meta.code !== "ja") return <Navigate to={`/${meta.code}/path`} replace />;
  if (!level) return <Navigate to="/ja/path" replace />;

  if (level === "N5") {
    return (
      <>
        <Link to="/ja/path" className="mb-4 inline-block font-bold text-[var(--acc)]">
          ← Tất cả cấp độ JLPT
        </Link>
        <Head title="Lộ trình JLPT N5" sub="Chọn một mục để xem riêng danh sách bài học." />
        <div className="grid gap-3 sm:grid-cols-2">
          {N5_SECTIONS.map(({ category, title, description }) => (
            <Link
              key={category}
              to={`/ja/path/jlpt/N5/section/${category}`}
              className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:px-5"
            >
              <div>
                <b className="text-base">{title}</b>
                <p className="mt-1 text-sm text-[var(--mut)]">{description}</p>
              </div>
              <span className="text-lg font-bold text-[var(--acc)]" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </>
    );
  }

  const wordCounts = new Map<number, number>();
  for (const word of words) {
    wordCounts.set(word.lessonNumber, (wordCounts.get(word.lessonNumber) ?? 0) + 1);
  }
  const lessonNumbers = [...wordCounts.keys()].sort((a, b) => a - b);
  const nextLesson = (lessonNumbers[lessonNumbers.length - 1] ?? 0) + 1;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link to="/ja/path" className="font-bold text-[var(--acc)]">← Tất cả cấp độ JLPT</Link>
        {account?.role === "ADMIN" && (
          <Link
            to={`/ja/admin/vocabulary?level=${level}&lesson=${nextLesson}`}
            className="font-bold text-[var(--acc)]"
          >
            Thêm bài / từ vựng
          </Link>
        )}
      </div>
      <Head
        title={`Lộ trình JLPT ${level}`}
        sub="Chọn bài học để xem nội dung từ vựng của cấp độ này."
      />

      {error ? (
        <p className="rounded-xl bg-[var(--badbg)] p-4 text-sm text-[var(--bad)]" role="alert">{error}</p>
      ) : loading ? (
        <p className="text-sm text-[var(--mut)]">Đang tải bài học {level}...</p>
      ) : lessonNumbers.length === 0 ? (
        <div className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">
          <p>{level} chưa có bài học. Bài sẽ xuất hiện khi quản trị viên thêm từ vựng cho cấp độ này.</p>
          {account?.role === "ADMIN" && (
            <Link
              to={`/ja/admin/vocabulary?level=${level}&lesson=1`}
              className="mt-2 inline-block font-bold text-[var(--acc)]"
            >
              Tạo bài đầu tiên
            </Link>
          )}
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
