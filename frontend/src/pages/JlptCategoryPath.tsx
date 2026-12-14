import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Head from "../components/Head";
import { api } from "../api/client";
import { N5_GRAMMAR_SUMMARIES } from "../data/jlpt/grammar/n5";
import { N5_EXERCISE_SUMMARIES } from "../data/jlpt/n5/exercises";
import { N5_READING_SUMMARIES } from "../data/jlpt/reading/n5";
import { N5_LISTENING_SUMMARIES } from "../data/jlpt/listening";
import { N4_GRAMMAR_SUMMARIES } from "../data/jlpt/grammar/n4";
import { N4_READING_SUMMARIES } from "../data/jlpt/reading/n4";
import { getVocabularyWords } from "../data/jlpt/vocabulary";
import type { JlptContentSummary, JlptLevel, JlptSectionCategory, VocabularyWord } from "../types";
import { useAccount } from "../auth/AccountContext";
import { useLang } from "../useLang";

const JLPT_LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];
const VOCAB_LESSONS: Partial<Record<JlptLevel, number[]>> = {
  N5: Array.from({ length: 25 }, (_, index) => index + 1),
  N4: Array.from({ length: 25 }, (_, index) => index + 26),
};
const SECTIONS: { category: JlptSectionCategory; title: string }[] = [
  { category: "vocabulary", title: "Từ vựng" },
  { category: "grammar", title: "Ngữ pháp" },
  { category: "reading", title: "Bài đọc" },
  { category: "listening", title: "Bài nghe" },
  { category: "exercises", title: "Bài tập" },
];

export default function JlptCategoryPath() {
  const { level: levelParam, category: categoryParam } = useParams();
  const meta = useLang();
  const { account } = useAccount();
  const level = JLPT_LEVELS.find((item) => item === levelParam) ?? null;
  const category = SECTIONS.find((item) => item.category === categoryParam)?.category;
  const [words, setWords] = useState<VocabularyWord[]>([]);
  const [lessons, setLessons] = useState<JlptContentSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

useEffect(() => {
    if (meta.code !== "ja" || !level || !category) return;
    let active = true;
    setLoading(true);
    setError("");
    setWords([]);
    setLessons([]);
    if (category === "vocabulary") {
      setWords(getVocabularyWords(level));
      setLoading(false);
      return () => { active = false; };
    }
    // N4: hiện có ngữ pháp, các mục khác chưa có
    if (level === "N4") {
      if (category === "grammar") setLessons(N4_GRAMMAR_SUMMARIES);
      if (category === "reading") setLessons(N4_READING_SUMMARIES);
      setLoading(false);
      return () => { active = false; };
    }
    
    if (level !== "N5") {
      // Các cấp khác: chưa có dữ liệu ngữ pháp/đọc/nghe/bài tập
      setLoading(false);
      return () => { active = false; };
    }
    if (category === "exercises") {
      setLessons(N5_EXERCISE_SUMMARIES);
      setLoading(false);
      return () => { active = false; };
    }
    if (category === "grammar") {
      setLessons(N5_GRAMMAR_SUMMARIES);
      setLoading(false);
      return () => { active = false; };
    }
    if (category === "reading") {
      setLessons(N5_READING_SUMMARIES);
      setLoading(false);
      return () => { active = false; };
    }
    if (category === "listening") {
      setLessons(N5_LISTENING_SUMMARIES);
      setLoading(false);
      api.getJlptContentLessons(meta.code, category)
        .then((result) => { if (active) setLessons([...N5_LISTENING_SUMMARIES, ...result]); })
        .catch(() => { /* API lỗi thì chỉ hiện bài viết sẵn */ });
      return () => { active = false; };
    }
    const request = api.getJlptContentLessons(meta.code, category).then((result) => {
      if (active) setLessons(result);
    });
    request.catch((reason: unknown) => {
      if (!active) return;
      setWords([]);
      setLessons([]);
      setError(reason instanceof Error ? reason.message : "Không tải được danh sách bài học.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [category, level, meta.code]);
  
  if (meta.code !== "ja") return <Navigate to={`/${meta.code}/path`} replace />;
  if (!level) return <Navigate to="/ja/path" replace />;
  if (!category) return <Navigate to={`/ja/path/jlpt/${level}`} replace />;

  const section = SECTIONS.find((item) => item.category === category);
  const wordCounts = new Map<number, number>();
  for (const word of words) {
    wordCounts.set(word.lessonNumber, (wordCounts.get(word.lessonNumber) ?? 0) + 1);
  }
  const vocabularyLessons = [...new Set([...(VOCAB_LESSONS[level] ?? []), ...wordCounts.keys()])].sort((a, b) => a - b);
  const hasItems = category === "vocabulary" ? vocabularyLessons.length > 0 : lessons.length > 0;
  const adminLink = category === "listening"
    ? `/ja/admin/jlpt-content?category=${category}&lesson=1`
    : null;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link to={`/ja/path/jlpt/${level}`} className="font-bold text-[var(--acc)]">← Lộ trình JLPT {level}</Link>
        {account?.role === "ADMIN" && adminLink && (
          <Link to={adminLink} className="font-bold text-[var(--acc)]">Quản lý {section?.title.toLowerCase()}</Link>
        )}
      </div>
      <Head
        title={`JLPT ${level} · ${section?.title}`}
        sub={`Danh sách bài học ${section?.title.toLowerCase()} riêng cho cấp độ ${level}.`}
      />

      {error ? (
        <p className="rounded-xl bg-[var(--badbg)] p-4 text-sm text-[var(--bad)]" role="alert">{error}</p>
      ) : loading ? (
        <p className="text-sm text-[var(--mut)]">Đang tải danh sách bài học...</p>
      ) : !hasItems ? (
        <div className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">
          <p>Mục này chưa có bài học.</p>
          {account?.role === "ADMIN" && adminLink && (
            <Link to={adminLink} className="mt-2 inline-block font-bold text-[var(--acc)]">
              Tạo bài đầu tiên
            </Link>
          )}
        </div>
      ) : category === "vocabulary" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {vocabularyLessons.map((lesson) => {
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
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              to={`/ja/path/jlpt/${level}/section/${category}/lesson/${lesson.id}`}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
            >
              <div>
                <b className="text-base">Bài {lesson.lessonNumber} · {lesson.title}</b>
                <p className="mt-1 text-sm text-[var(--mut)]">{section?.title}</p>
              </div>
              <span className="text-lg font-bold text-[var(--acc)]" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}