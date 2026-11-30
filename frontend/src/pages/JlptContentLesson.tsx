import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Head from "../components/Head";
import { api } from "../api/client";
import type { JlptContentCategory, JlptContentLesson } from "../types";
import { useAccount } from "../auth/AccountContext";
import { useLang } from "../useLang";

const CATEGORIES: { category: JlptContentCategory; title: string }[] = [
  { category: "grammar", title: "Ngữ pháp" },
  { category: "reading", title: "Bài đọc" },
  { category: "listening", title: "Bài nghe" },
  { category: "exercises", title: "Bài tập" },
];

export default function JlptContentLesson() {
  const { level: levelParam, category: categoryParam, lessonId } = useParams();
  const meta = useLang();
  const { account } = useAccount();
  const category = CATEGORIES.find((item) => item.category === categoryParam);
  const id = lessonId ?? "";
  const validId = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id);
  const [lesson, setLesson] = useState<JlptContentLesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (meta.code !== "ja" || levelParam !== "N5" || !category || !validId) return;
    let active = true;
    setLoading(true);
    setError("");
    api.getJlptContentLesson(meta.code, id).then((result) => {
      if (!active) return;
      if (result.level !== "N5" || result.category !== category.category) {
        setLesson(null);
        setError("Bài học không thuộc mục này.");
        return;
      }
      setLesson(result);
    }).catch((reason: unknown) => {
      if (!active) return;
      setLesson(null);
      setError(reason instanceof Error ? reason.message : "Không tải được bài học.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [category, id, levelParam, meta.code, validId]);

  if (meta.code !== "ja") return <Navigate to={`/${meta.code}/path`} replace />;
  if (levelParam !== "N5" || !category || !validId) return <Navigate to="/ja/path/jlpt/N5" replace />;

  const categoryPath = `/ja/path/jlpt/N5/section/${category.category}`;
  const adminPath = `/ja/admin/jlpt-content?category=${category.category}&lesson=${lesson?.lessonNumber ?? 1}`;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link to={categoryPath} className="font-bold text-[var(--acc)]">← Danh sách {category.title.toLowerCase()}</Link>
        {account?.role === "ADMIN" && <Link to={adminPath} className="font-bold text-[var(--acc)]">Quản lý nội dung</Link>}
      </div>
      {error ? (
        <p className="rounded-xl bg-[var(--badbg)] p-4 text-sm text-[var(--bad)]" role="alert">{error}</p>
      ) : loading || !lesson ? (
        <p className="text-sm text-[var(--mut)]">Đang tải bài học...</p>
      ) : (
        <>
          <Head
            title={`N5 · Bài ${lesson.lessonNumber}: ${lesson.title}`}
            sub={category.title}
          />
          {lesson.audioUrl && (
            <audio
              controls
              preload="none"
              src={lesson.audioUrl}
              className="mb-5 w-full"
            >
              Trình duyệt của bạn không hỗ trợ phát audio.
            </audio>
          )}
          <article className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 leading-7 whitespace-pre-wrap sm:p-6">
            {lesson.content}
          </article>
        </>
      )}
    </>
  );
}
