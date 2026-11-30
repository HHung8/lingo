import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Head from "../components/Head";
import { LANG_LIST } from "../data/content";
import type { AdminLesson, AdminUnit, Lang } from "../types";
import { useAccount } from "../auth/AccountContext";
import { useLang } from "../useLang";

export default function AdminLessons() {
  const meta = useLang();
  const { account, adminRequest } = useAccount();
  console.log("AdminLessons render", { account, meta });
  const [language, setLanguage] = useState<Lang>(meta.code);
  const [units, setUnits] = useState<AdminUnit[]>([]);
  const [lessons, setLessons] = useState<AdminLesson[]>([]);
  const [unitId, setUnitId] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (account?.role !== "ADMIN") return;
    let active = true;
    setLoading(true);
    setError("");
    Promise.all([
      adminRequest<AdminUnit[]>(`units?lang=${language}`),
      adminRequest<AdminLesson[]>(`lessons?lang=${language}`),
    ])
      .then(([nextUnits, nextLessons]) => {
        if (!active) return;
        setUnits(nextUnits);
        setLessons(nextLessons);
        setUnitId((current) => nextUnits.some((unit) => String(unit.id) === current)
          ? current
          : String(nextUnits[0]?.id ?? ""));
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "Không tải được dữ liệu bài học.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [account?.role, adminRequest, language]);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
    setNotice("");
  };

  const editLesson = (lesson: AdminLesson) => {
    setEditingId(lesson.id);
    setUnitId(String(lesson.unitId));
    setTitle(lesson.title);
    setContent(lesson.content);
    setError("");
    setNotice("");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    const wasEditing = editingId !== null;
    try {
      const saved = await adminRequest<AdminLesson>(
        editingId ? `lessons/${editingId}` : "lessons",
        editingId ? "PUT" : "POST",
        wasEditing ? { title, content } : { unitId: Number(unitId), title, content },
      );
      setLessons((current) => editingId
        ? current.map((lesson) => lesson.id === saved.id ? saved : lesson)
        : [...current, saved]);
      resetForm();
      setNotice(wasEditing ? "Đã cập nhật bài học." : "Đã tạo bài học mới.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Không thể lưu bài học.");
    } finally {
      setSaving(false);
    }
  };

  if (account?.role !== "ADMIN") {
    return (
      <>
        <Head title="Quản trị bài học" sub="Chỉ tài khoản được cấp quyền ADMIN mới có thể quản lý nội dung." />
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
          <p className="mb-4 text-sm text-[var(--mut)]">
            {account ? "Tài khoản hiện tại chưa có quyền quản trị." : "Hãy đăng nhập bằng tài khoản quản trị để tiếp tục."}
          </p>
          <Link to={`/${meta.code}/account`} className="font-bold text-[var(--acc)]">Đến trang tài khoản</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Head title="Quản trị bài học" sub="Tạo bài mới hoặc chọn một bài để chỉnh sửa nội dung." />
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        {meta.code === "ja" && (
          <Link to="/ja/admin/vocabulary" className="font-bold text-[var(--acc)]">
            Quản lý từ vựng JLPT
          </Link>
        )}
        <label className="grid gap-1 text-sm font-bold">
          Ngôn ngữ
          <select
            value={language}
            onChange={(event) => { setLanguage(event.target.value as Lang); resetForm(); }}
            className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 text-[var(--ink)]"
          >
            {LANG_LIST.map((item) => <option key={item.code} value={item.code}>{item.native}</option>)}
          </select>
        </label>
        <button
          type="button"
          onClick={resetForm}
          className="min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-4 font-bold text-[var(--onacc)]"
        >
          Tạo bài mới
        </button>
      </div>

      {error && <p className="mb-4 rounded-xl bg-[var(--badbg)] p-3 text-sm text-[var(--bad)]" role="alert">{error}</p>}
      {notice && <p className="mb-4 rounded-xl bg-[var(--okbg)] p-3 text-sm text-[var(--ok)]" role="status">{notice}</p>}

      <form onSubmit={submit} className="mb-6 grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5">
        <h2 className="text-lg font-bold">{editingId ? "Chỉnh sửa bài học" : "Tạo bài học"}</h2>
        <label className="grid gap-1 text-sm font-semibold">
          Chặng học
          <select
            required
            value={unitId}
            disabled={Boolean(editingId)}
            onChange={(event) => setUnitId(event.target.value)}
            className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 text-[var(--ink)] disabled:opacity-70"
          >
            {units.map((unit) => <option key={unit.id} value={unit.id}>{unit.title}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          Tiêu đề
          <input
            required
            maxLength={160}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 text-[var(--ink)]"
          />
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          Nội dung bài học
          <textarea
            required
            maxLength={20000}
            rows={10}
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder={"Nhập nội dung bài học. Xuống dòng để chia đoạn.\n\nVí dụ:\nこんにちは — Konnichiwa — Xin chào"}
            className="rounded-lg border border-[var(--line)] bg-[var(--bg)] p-3 leading-6 text-[var(--ink)]"
          />
          <span className="font-normal text-[var(--mut)]">Tối đa 20.000 ký tự; xuống dòng sẽ được giữ nguyên khi hiển thị.</span>
        </label>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={saving || loading || units.length === 0}
            className="min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] disabled:cursor-default disabled:opacity-50"
          >
            {saving ? "Đang lưu..." : editingId ? "Lưu thay đổi" : "Tạo bài học"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="min-h-11 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 font-bold">
              Hủy chỉnh sửa
            </button>
          )}
        </div>
      </form>

      <section>
        <h2 className="mb-3 text-lg font-bold">Các bài học</h2>
        {loading ? <p className="text-sm text-[var(--mut)]">Đang tải...</p> : lessons.length === 0 ? (
          <p className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">Chặng này chưa có bài học nào.</p>
        ) : (
          <div className="grid gap-2">
            {lessons.map((lesson) => (
              <div key={lesson.id} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--card)] p-3">
                <div className="min-w-0">
                  <b className="block truncate">{lesson.title}</b>
                  <span className="text-sm text-[var(--mut)]">{lesson.unit}</span>
                </div>
                <button
                  type="button"
                  onClick={() => editLesson(lesson)}
                  className="min-h-10 shrink-0 cursor-pointer rounded-lg border border-[var(--line)] px-3 text-sm font-bold hover:border-[var(--acc)]"
                >
                  Sửa
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
