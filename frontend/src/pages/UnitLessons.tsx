import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Head from "../components/Head";
import { api } from "../api/client";
import type { Lesson, Unit } from "../types";
import { useLang } from "../useLang";

export default function UnitLessons() {
  const meta = useLang();
  const { unitIndex } = useParams();
  const [data, setData] = useState<{ units: Unit[]; lessons: Lesson[] } | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([api.getUnits(meta.code), api.getLessons(meta.code)]).then(([units, lessons]) => {
      if (active) setData({ units, lessons });
    });
    return () => { active = false; };
  }, [meta.code]);

  if (!data) return <p className="text-sm text-[var(--mut)]">Đang tải danh sách bài học...</p>;

  const index = Number(unitIndex);
  const unit = Number.isInteger(index) && index > 0 ? data.units[index - 1] : undefined;
  if (!unit) {
    return (
      <>
        <Head title="Không tìm thấy chặng học" sub="Chặng này có thể đã được thay đổi." />
        <Link to={`/${meta.code}/path`} className="font-bold text-[var(--acc)]">Quay lại lộ trình</Link>
      </>
    );
  }

  const lessons = data.lessons.filter((lesson) => lesson.unit === unit.t);
  return (
    <>
      <Head
        title={unit.t}
        sub={`${lessons.length} bài học · Chọn một bài để bắt đầu.`}
      />
      {lessons.length > 0 ? (
        <div className="grid gap-3">
          {lessons.map((lesson, index) => (
            <Link
              key={lesson.id}
              to={`/${meta.code}/lesson/${lesson.id}`}
              className="flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:px-5"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--bg)] font-bold text-[var(--acc)]">
                {index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <b className="block">{lesson.title}</b>
                <span className="text-sm text-[var(--mut)]">Mở bài học</span>
              </span>
              <span aria-hidden="true" className="text-xl text-[var(--mut)]">→</span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">Chặng này chưa có bài học.</p>
      )}
      <Link
        to={`/${meta.code}/path`}
        className="mt-5 inline-flex min-h-11 items-center rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 font-bold text-[var(--ink)] no-underline hover:border-[var(--acc)]"
      >
        Quay lại lộ trình
      </Link>
    </>
  );
}
