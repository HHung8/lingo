import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import ExerciseRunner from "../components/ExerciseRunner";
import Head from "../components/Head";
import GrammarContent from "../components/GrammarContent";
import ListeningPractice from "../components/ListeningPractice";
import { api } from "../api/client";
import { getN5GrammarLesson } from "../data/jlpt/grammar/n5";
import { getN5ExerciseLesson, getN4ExerciseLesson } from "../data/jlpt/exercies";
import { getN5ReadingLesson } from "../data/jlpt/reading/n5";
import { getN4GrammarLesson } from "../data/jlpt/grammar/n4";
import type { JlptContentCategory, JlptContentLesson, JlptLevel } from "../types";
import { useAccount } from "../auth/AccountContext";
import { useLang } from "../useLang";
import ReadingViewer from "../components/ReadingViewer";
import ListeningViewer from "../components/ListeningViewer";
import ListeningQuiz from "../components/ListeningQuiz";
import { getN5ListeningLesson, getN4ListeningLesson } from "../data/jlpt/listening";
import { getN4ReadingLesson } from "../data/jlpt/reading";

const JLPT_LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];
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
  const level = JLPT_LEVELS.find((item) => item === levelParam) ?? null;
  const category = CATEGORIES.find((item) => item.category === categoryParam);
  const id = lessonId ?? "";
  const NUM_RE = /^[1-9]\d*$/;
  const UUID_RE = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;
  const validId = category?.category === "listening"
    ? NUM_RE.test(id) || UUID_RE.test(id)
    : NUM_RE.test(id);
  const [lesson, setLesson] = useState<JlptContentLesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (meta.code !== "ja" || !level || !category || !validId) return;
    let active = true;
    setLoading(true);
    setError("");

    // ===== N4 =====
    if (level === "N4" && (category.category !== "listening" || NUM_RE.test(id))) {
      if (category.category === "grammar") {
        const result = getN4GrammarLesson(Number(id));
        setLesson(result);
        if (!result) setError("Không tìm thấy bài ngữ pháp này.");
        setLoading(false);
        return () => { active = false; };
      }
      if (category.category === "reading") {
        const result = getN4ReadingLesson(Number(id));
        setLesson(result);
        if (!result) setError("Không tìm thấy bài đọc này.");
        setLoading(false);
        return () => { active = false; };
      }
      if (category.category === "exercises") {
        const result = getN4ExerciseLesson(Number(id));
        setLesson(result);
        if (!result) setError("Không tìm thấy bài tập này.");
        setLoading(false);
        return () => { active = false; };
      }
      if (category.category === "listening") {
        const result = getN4ListeningLesson(Number(id));
        setLesson(result);
        if (!result) setError("Không tìm thấy bài nghe này.");
        setLoading(false);
        return () => { active = false; };
      }
      setLesson(null);
      setError("Chưa có dữ liệu N4 cho mục này.");
      setLoading(false);
      return () => { active = false; };
    }

    // ===== Các cấp khác ngoài N5 =====
    if (level !== "N5" && level !== "N4") {
      setLesson(null);
      setError(`Chưa có dữ liệu ${level} cho mục này.`);
      setLoading(false);
      return () => { active = false; };
    }

    // ===== N5 =====
    if (category.category === "exercises") {
      const result = getN5ExerciseLesson(Number(id));
      setLesson(result);
      if (!result) setError("Không tìm thấy bài tập này.");
      setLoading(false);
      return () => { active = false; };
    }
    if (category.category === "grammar") {
      const result = getN5GrammarLesson(Number(id));
      setLesson(result);
      if (!result) setError("Không tìm thấy bài ngữ pháp này.");
      setLoading(false);
      return () => { active = false; };
    }
    if (category.category === "reading") {
      const result = getN5ReadingLesson(Number(id));
      setLesson(result);
      if (!result) setError("Không tìm thấy bài đọc này.");
      setLoading(false);
      return () => { active = false; };
    }
    if (category.category === "listening" && NUM_RE.test(id)) {
      const result = getN5ListeningLesson(Number(id));
      setLesson(result);
      if (!result) setError("Không tìm thấy bài nghe này.");
      setLoading(false);
      return () => { active = false; };
    }
    api.getJlptContentLesson(meta.code, id).then((result) => {
      if (!active) return;
      if (result.level !== level || result.category !== category.category) {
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
  }, [category, id, level, meta.code, validId]);
  if (meta.code !== "ja") return <Navigate to={`/${meta.code}/path`} replace />;
  if (!level) return <Navigate to="/ja/path" replace />;
  if (!category || !validId) return <Navigate to={`/ja/path/jlpt/${level}`} replace />;

  const categoryPath = `/ja/path/jlpt/${level}/section/${category.category}`;
  const adminPath = `/ja/admin/jlpt-content?category=${category.category}&lesson=${lesson?.lessonNumber ?? 1}`;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link to={categoryPath} className="font-bold text-[var(--acc)]">← Danh sách {category.title.toLowerCase()}</Link>
        {account?.role === "ADMIN" && category.category === "listening" && (
          <Link to={adminPath} className="font-bold text-[var(--acc)]">Quản lý nội dung</Link>
        )}
      </div>
      {error ? (
        <p className="rounded-xl bg-[var(--badbg)] p-4 text-sm text-[var(--bad)]" role="alert">{error}</p>
      ) : loading || !lesson ? (
        <p className="text-sm text-[var(--mut)]">Đang tải bài học...</p>
      ) : (
        <>
          <Head
            title={`${level} · Bài ${lesson.lessonNumber}: ${lesson.title}`}
            sub={category.title}
          />
          {lesson.audioUrl && category.category !== "listening" && (
            <audio
              controls
              preload="none"
              src={lesson.audioUrl}
              className="mb-5 w-full"
            >
              Trình duyệt của bạn không hỗ trợ phát audio.
            </audio>
          )}
          <article className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 leading-7 sm:p-6">
            {category.category === "grammar" ? (
              <GrammarContent content={lesson.content} />
            ) : category.category === "listening" ? (
              lesson.listening?.questions?.length ? (
                <ListeningQuiz questions={lesson.listening.questions} />
              ) : lesson.listening ? (
                <ListeningViewer lesson={lesson} />
              ) : (
                <ListeningPractice lesson={lesson} />
              )
            ) : category.category === "exercises" ? (
              lesson.exerciseSet?.sections?.length ? (
                <div className="grid gap-5">
                  {lesson.content && <p className="whitespace-pre-wrap text-[var(--mut)]">{lesson.content}</p>}
                  <ExerciseRunner exerciseSet={lesson.exerciseSet} />
                </div>
              ) : (
                <div className="grid gap-4">
                  {lesson.content && <p className="whitespace-pre-wrap text-[var(--mut)]">{lesson.content}</p>}
                  <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-sm">
                    <p className="font-bold">Bài này chưa có câu hỏi tương tác.</p>
                    <p className="mt-1 text-[var(--mut)]">
                      Nội dung phía trên chỉ là văn bản; chưa có dạng bài và đáp án để hiển thị.
                    </p>
                    {account?.role === "ADMIN" ? (
                      <p className="mt-2 text-[var(--mut)]">Thêm câu hỏi trong file dữ liệu bài tập JLPT {level}.</p>
                    ) : null}
                  </div>
                </div>
              )
            ) : (
              <div className="grid gap-6">
                {category.category === "reading" && lesson.reading ? (
                  <ReadingViewer reading={lesson.reading} />
                ) : (
                  <div className="whitespace-pre-wrap">{lesson.content || "Bài học chưa có nội dung."}</div>
                )}
                {category.category === "reading" && lesson.exerciseSet?.sections?.length ? (
                  <div className="border-t border-[var(--line)] pt-5">
                    <ExerciseRunner exerciseSet={lesson.exerciseSet} />
                  </div>
                ) : null}
              </div>
            )}
          </article>
          {/* <details className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
            <summary className="cursor-pointer font-bold text-[var(--acc)]">Dịch nhanh</summary>
            <div className="mt-3"><Translator /></div>
          </details> */}
        </>
      )}
    </>
  );
}
