import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Head from "../components/Head";
import { api } from "../api/client";
import type { Lesson as LessonContent } from "../types";
import { useLang } from "../useLang";

export default function Lesson() {
  const meta = useLang();
  const { lessonId } = useParams();
  const [lessons, setLessons] = useState<LessonContent[] | null>(null);

  useEffect(() => {
    let active = true;
    api.getLessons(meta.code).then((result) => {
      if (active) setLessons(result);
    });
    return () => { active = false; };
  }, [meta.code]);

  const id = Number(lessonId);
  const lesson = lessons?.find((item) => item.id === id);

  if (!lessons) return <p className="text-sm text-[var(--mut)]">Đang tải bài học...</p>;
  if (!lesson) {
    return (
      <>
        <Head title="Không tìm thấy bài học" sub="Bài học này có thể đã được chuyển hoặc xóa." />
        <Link to={`/${meta.code}/path`} className="font-bold text-[var(--acc)]">Quay lại lộ trình</Link>
      </>
    );
  }

  return (
    <>
      <Head title={lesson.title} sub={lesson.unit} />
      <article className="mb-6 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 leading-8 shadow-sm sm:p-7">
        {lesson.content
          ? <p className="whitespace-pre-line">{lesson.content}</p>
          : <p className="text-sm text-[var(--mut)]">Bài học này chưa có nội dung.</p>}
      </article>
      <Link
        to={`/${meta.code}/path`}
        className="inline-flex min-h-11 items-center rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 font-bold text-[var(--ink)] no-underline hover:border-[var(--acc)]"
      >
        Quay lại lộ trình
      </Link>
    </>
  );
}
