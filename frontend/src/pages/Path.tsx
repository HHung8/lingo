import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Head from "../components/Head";
import { api } from "../api/client";
import type { JlptLevel, Lesson, Unit } from "../types";
import { useLang } from "../useLang";

const TAG = { done: "Hoàn thành", now: "Đang học", lock: "Chưa mở" };
const JLPT_LEVELS: { level: JlptLevel; description: string }[] = [
  { level: "N5", description: "Cấp độ cơ bản nhất" },
  { level: "N4", description: "Cấp độ sơ cấp" },
  { level: "N3", description: "Cấp độ trung cấp" },
  { level: "N2", description: "Cấp độ trung cao" },
  { level: "N1", description: "Cấp độ cao nhất" },
];

export default function Path() {
  const m = useLang();
  const [units, setUnits] = useState<Unit[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  useEffect(() => {
    if (m.code === "ja") return;
    Promise.all([api.getUnits(m.code), api.getLessons(m.code)]).then(([nextUnits, nextLessons]) => {
      setUnits(nextUnits);
      setLessons(nextLessons);
    });
  }, [m.code]);

  if (m.code === "ja") {
    const kanaScripts = [
      { script: "hiragana", title: "Hiragana", character: "あ", description: "Bảng chữ mềm cơ bản" },
      { script: "katakana", title: "Katakana", character: "ア", description: "Bảng chữ dùng cho từ ngoại lai" },
    ] as const;

    return (
      <>
        <Head title="Lộ trình tiếng Nhật" sub="Ôn bảng chữ cái hoặc chọn một cấp độ JLPT để bắt đầu học." />
        <section className="mb-6">
          <h2 className="mb-3 text-lg font-bold">Bảng chữ cái tiếng Nhật</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {kanaScripts.map(({ script, title, character, description }) => (
              <Link
                key={script}
                to={`/ja/kana/${script}`}
                className="flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
              >
                <span className="font-[var(--disp)] text-4xl font-bold text-[var(--acc)]" aria-hidden="true">{character}</span>
                <span>
                  <b className="block">{title}</b>
                  <span className="text-sm text-[var(--mut)]">{description}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
        <h2 className="mb-3 text-lg font-bold">Lộ trình JLPT</h2>
        <div className="grid gap-3">
          {JLPT_LEVELS.map(({ level, description }) => (
            <Link
              key={level}
              to={`/ja/path/jlpt/${level}`}
              className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:px-5"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--bg)] font-[var(--disp)] text-xl font-extrabold">{level}</span>
                <div>
                  <b className="text-base">JLPT {level}</b>
                  <p className="mt-1 text-sm text-[var(--mut)]">{description}</p>
                </div>
              </div>
              <span className="text-lg font-bold text-[var(--acc)]" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <Head title={`Lộ trình ${m.level}`} sub="Học lần lượt từng chặng. Chặng sau mở khóa khi bạn hoàn thành chặng trước." />
      <div className="grid gap-4">
        {units.map((u, i) => {
          const kanaScript = m.code === "ja" && i < 2
            ? i === 0 ? "hiragana" : "katakana"
            : null;
          const unitLessons = lessons.filter((lesson) => lesson.unit === u.t);
          const content = (
            <>
              <span
                className={`w-11 shrink-0 text-center font-[var(--disp)] text-3xl font-extrabold ${
                  u.st === "done" ? "text-[var(--ok)]" : "text-[var(--ink)]"
                }`}
                aria-hidden="true"
              >
                {u.j}
              </span>
              <div className="min-w-0 flex-1">
                <b>{u.t}</b>
                <p className="text-sm text-[var(--mut)]">{u.s}</p>
                {u.p ? (
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--line)]">
                    <div className="h-full rounded-full bg-[var(--acc)]" style={{ width: `${u.p}%` }} />
                  </div>
                ) : null}
              </div>
              <span className="shrink-0 rounded-full bg-[var(--line)] px-2.5 py-1 text-xs font-bold">{TAG[u.st]}</span>
            </>
          );
          const className = `rounded-2xl border bg-[var(--card)] p-4 sm:px-5 ${
            u.st === "now"
              ? "border-2 border-[var(--acc)]"
              : u.st === "lock"
                ? "border-[var(--line)] opacity-70"
                : "border-[var(--line)]"
          }`;

          return kanaScript ? (
            <Link
              key={u.t}
              to={`/${m.code}/kana/${kanaScript}`}
              className={`${className} flex items-center gap-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]`}
            >
              {content}
            </Link>
          ) : unitLessons.length > 0 ? (
            <Link
              key={u.t}
              to={`/${m.code}/unit/${i + 1}`}
              className={`${className} flex items-center gap-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]`}
            >
              {content}
            </Link>
          ) : (
            <div key={u.t} className={`${className} flex items-center gap-4`}>
              {content}
            </div>
          );
        })}
      </div>
    </>
  );
}
