import { useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Head from "../components/Head";
import ExerciseEditor from "../components/ExerciseEditor";
import type { ExerciseSet, JlptContentCategory, JlptContentLesson, JlptContentSummary } from "../types";
import { useAccount } from "../auth/AccountContext";
import { useLang } from "../useLang";

const CATEGORIES: { category: JlptContentCategory; title: string }[] = [
  { category: "grammar", title: "Ngữ pháp" },
  { category: "reading", title: "Bài đọc" },
  { category: "listening", title: "Bài nghe" },
  { category: "exercises", title: "Bài tập" },
];

export default function AdminJlptContent() {
  const meta = useLang();
  const { account, adminRequest } = useAccount();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<JlptContentCategory>(
    () => CATEGORIES.find((item) => item.category === searchParams.get("category"))?.category ?? "grammar",
  );
  const [lessonNumber, setLessonNumber] = useState(() => {
    const lesson = Number(searchParams.get("lesson"));
    return Number.isSafeInteger(lesson) && lesson > 0 ? lesson : 1;
  });
  const [lessons, setLessons] = useState<JlptContentSummary[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [exerciseSet, setExerciseSet] = useState<ExerciseSet>({ sections: [] });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingEditId, setLoadingEditId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (account?.role !== "ADMIN") return;
    let active = true;
    setLoading(true);
    setError("");
    adminRequest<JlptContentSummary[]>(`jlpt-content?category=${category}`)
      .then((result) => { if (active) setLessons(result); })
      .catch((reason: unknown) => {
        if (active) {
          setLessons([]);
          setError(reason instanceof Error ? reason.message : "Không tải được bài học.");
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [account?.role, adminRequest, category]);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
    setAudioUrl("");
    setExerciseSet({ sections: [] });
  };

  const editLesson = async (summary: JlptContentSummary) => {
    setLoadingEditId(summary.id);
    setError("");
    setNotice("");
    try {
      const lesson = await adminRequest<JlptContentLesson>(`jlpt-content/${summary.id}`);
      setEditingId(lesson.id);
      setLessonNumber(lesson.lessonNumber);
      setTitle(lesson.title);
      setContent(lesson.content);
      setAudioUrl(lesson.audioUrl);
      setExerciseSet(lesson.exerciseSet ?? { sections: [] });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Không tải được bài cần chỉnh sửa.");
    } finally {
      setLoadingEditId(null);
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    const wasEditing = editingId !== null;
    try {
      const saved = await adminRequest<JlptContentLesson>(
        editingId ? `jlpt-content/${editingId}` : "jlpt-content",
        editingId ? "PUT" : "POST",
        {
          category,
          lessonNumber,
          title,
          content,
          audioUrl: category === "listening" ? audioUrl : "",
          exerciseSet: category === "exercises" ? exerciseSet : { sections: [] },
        },
      );
      const summary: JlptContentSummary = {
        id: saved.id,
        level: saved.level,
        category: saved.category,
        lessonNumber: saved.lessonNumber,
        title: saved.title,
        hasAudio: Boolean(saved.audioUrl),
      };
      setLessons((current) => wasEditing
        ? current.map((item) => item.id === saved.id ? summary : item)
        : [...current, summary]);
      resetForm();
      setNotice(wasEditing ? "Đã cập nhật bài học." : "Đã thêm bài học.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Không thể lưu bài học.");
    } finally {
      setSaving(false);
    }
  };

  const removeLesson = async (lesson: JlptContentSummary) => {
    if (!window.confirm(`Xóa bài ${lesson.lessonNumber}: ${lesson.title}?`)) return;
    setError("");
    setNotice("");
    try {
      await adminRequest<{ deleted: boolean }>(`jlpt-content/${lesson.id}`, "DELETE");
      setLessons((current) => current.filter((item) => item.id !== lesson.id));
      if (editingId === lesson.id) resetForm();
      setNotice("Đã xóa bài học.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Không thể xóa bài học.");
    }
  };

  if (account?.role !== "ADMIN") {
    return (
      <>
        <Head title="Quản trị nội dung JLPT N5" sub="Chỉ tài khoản ADMIN mới có thể quản lý bài học." />
        <Link to={`/${meta.code}/account`} className="font-bold text-[var(--acc)]">Đến trang tài khoản</Link>
      </>
    );
  }

  const activeCategory = CATEGORIES.find((item) => item.category === category);
  const lessonNumbers = [...new Set(lessons.map((lesson) => lesson.lessonNumber))].sort((a, b) => a - b);
  const selectedLesson = lessons.find((lesson) => lesson.lessonNumber === lessonNumber);

  return (
    <>
      <Head title="Quản trị nội dung JLPT N5" sub="Tạo, chỉnh sửa hoặc xóa bài trong từng mục riêng." />
      <div className="mb-5 flex flex-wrap gap-3">
        <Link to="/ja/path/jlpt/N5" className="font-bold text-[var(--acc)]">Xem lộ trình N5</Link>
        <Link to="/ja/admin/vocabulary?level=N5" className="font-bold text-[var(--acc)]">Quản lý từ vựng</Link>
        <Link to="/ja/admin" className="font-bold text-[var(--acc)]">Quản lý bài học khác</Link>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Chọn mục nội dung">
        {CATEGORIES.map((item) => (
          <button
            key={item.category}
            type="button"
            aria-pressed={category === item.category}
            disabled={saving || loadingEditId !== null}
            onClick={() => {
              setCategory(item.category);
              setSearchParams({ category: item.category, lesson: "1" }, { replace: true });
              setLessonNumber(1);
              resetForm();
              setNotice("");
            }}
            className={`min-h-11 cursor-pointer rounded-lg border px-3 text-sm font-bold disabled:cursor-default disabled:opacity-50 ${
              category === item.category
                ? "border-[var(--acc)] bg-[var(--acc)] text-[var(--onacc)]"
                : "border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap items-end gap-3">
        <label className="grid gap-1 text-sm font-semibold">
          Số bài
          <input
            required
            type="number"
            min={1}
            max={2147483647}
            value={lessonNumber}
            disabled={saving || loadingEditId !== null}
            onChange={(event) => {
              setLessonNumber(event.currentTarget.valueAsNumber || 1);
              resetForm();
            }}
            className="min-h-11 w-36 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3"
          />
        </label>
        {lessonNumbers.map((lesson) => (
          <button
            key={lesson}
            type="button"
            aria-pressed={lessonNumber === lesson}
            disabled={saving || loadingEditId !== null}
            onClick={() => {
              setLessonNumber(lesson);
              setSearchParams({ category, lesson: String(lesson) }, { replace: true });
              resetForm();
              setNotice("");
            }}
            className={`min-h-11 cursor-pointer rounded-lg border px-3 text-sm font-bold disabled:cursor-default disabled:opacity-50 ${
              lessonNumber === lesson
                ? "border-[var(--acc)] bg-[var(--acc)] text-[var(--onacc)]"
                : "border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"
            }`}
          >
            Bài {lesson}
          </button>
        ))}
      </div>

      {error && <p className="mb-4 rounded-xl bg-[var(--badbg)] p-3 text-sm text-[var(--bad)]" role="alert">{error}</p>}
      {notice && <p className="mb-4 rounded-xl bg-[var(--okbg)] p-3 text-sm text-[var(--ok)]" role="status">{notice}</p>}

      <form onSubmit={submit} className="mb-6 grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5">
        <h2 className="text-lg font-bold">
          {editingId ? "Chỉnh sửa bài học" : `Thêm bài ${lessonNumber} · ${activeCategory?.title}`}
        </h2>
        <label className="grid gap-1 text-sm font-semibold">
          Tiêu đề bài học
          <input
            required
            maxLength={160}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3"
          />
        </label>
        {category === "listening" && (
          <label className="grid gap-1 text-sm font-semibold">
            URL audio (không bắt buộc)
            <input
              type="url"
              maxLength={2048}
              value={audioUrl}
              onChange={(event) => setAudioUrl(event.target.value)}
              placeholder="https://..."
              className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3"
            />
          </label>
        )}
        {category === "exercises" && (
          <ExerciseEditor value={exerciseSet} onChange={setExerciseSet} disabled={saving} />
        )}
        <label className="grid gap-1 text-sm font-semibold">
          {category === "exercises" ? "Hướng dẫn / nội dung bổ sung (không bắt buộc)" : category === "listening" ? "Transcript / hướng dẫn" : "Nội dung"}
          <textarea
            required={category !== "exercises"}
            maxLength={20000}
            rows={10}
            value={content}
            onChange={(event) => setContent(event.target.value)}
            className="rounded-lg border border-[var(--line)] bg-[var(--bg)] p-3 leading-6"
          />
          <span className="font-normal text-[var(--mut)]">
            {category === "exercises"
              ? "Không bắt buộc nếu đã thêm câu hỏi có cấu trúc ở phía trên. Nội dung cũ dạng văn bản vẫn được giữ để tương thích."
              : category === "grammar"
                ? "Tối đa 20.000 ký tự. Dùng các nhãn Ý nghĩa:, Dùng để:, Cấu trúc:, Ví dụ: và Lưu ý: để nội dung được trình bày thành các khối màu."
              : "Tối đa 20.000 ký tự."}
          </span>
        </label>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={saving || loading || lessonNumber < 1}
            className="min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] disabled:opacity-50"
          >
            {saving ? "Đang lưu..." : editingId ? "Lưu thay đổi" : "Thêm bài"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="min-h-11 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 font-bold">
              Hủy chỉnh sửa
            </button>
          )}
        </div>
      </form>

      <section>
        <h2 className="mb-3 text-lg font-bold">{activeCategory?.title} · Bài {lessonNumber}</h2>
        {loading ? <p className="text-sm text-[var(--mut)]">Đang tải...</p> : error ? null : !selectedLesson ? (
          <p className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">Chưa có nội dung cho bài này.</p>
        ) : (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--card)] p-3">
            <div className="min-w-0">
              <b className="block truncate">{selectedLesson.title}</b>
              {selectedLesson.hasAudio && <span className="text-sm text-[var(--mut)]">Đã có URL audio</span>}
            </div>
            <div className="flex shrink-0 gap-2">
              <button type="button" disabled={saving || loadingEditId !== null} onClick={() => editLesson(selectedLesson)} className="min-h-10 cursor-pointer rounded-lg border border-[var(--line)] px-3 text-sm font-bold hover:border-[var(--acc)] disabled:opacity-50">{loadingEditId === selectedLesson.id ? "Đang tải..." : "Sửa"}</button>
              <button type="button" disabled={saving || loadingEditId !== null} onClick={() => removeLesson(selectedLesson)} className="min-h-10 cursor-pointer rounded-lg border border-[var(--line)] px-3 text-sm font-bold text-[var(--bad)] hover:border-[var(--bad)] disabled:opacity-50">Xóa</button>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
