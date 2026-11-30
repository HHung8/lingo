import { useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Head from "../components/Head";
import type { JlptLevel, VocabularyWord } from "../types";
import { useAccount } from "../auth/AccountContext";
import { useLang } from "../useLang";

const LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];

export default function AdminVocabulary() {
  const meta = useLang();
  const { account, adminRequest } = useAccount();
  const [searchParams, setSearchParams] = useSearchParams();
  const [level, setLevel] = useState<JlptLevel>(
    () => LEVELS.find((item) => item === searchParams.get("level")) ?? "N5",
  );
  const [lessonNumber, setLessonNumber] = useState(() => {
    const lesson = Number(searchParams.get("lesson"));
    return Number.isSafeInteger(lesson) && lesson > 0 ? lesson : 1;
  });
  const [words, setWords] = useState<VocabularyWord[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [word, setWord] = useState("");
  const [reading, setReading] = useState("");
  const [meaning, setMeaning] = useState("");
  const [example, setExample] = useState("");
  const [translation, setTranslation] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (account?.role !== "ADMIN") return;
    let active = true;
    setLoading(true);
    setError("");
    adminRequest<VocabularyWord[]>(`vocabulary?level=${level}`)
      .then((result) => { if (active) setWords(result); })
      .catch((reason: unknown) => {
        if (active) {
          setWords([]);
          setError(reason instanceof Error ? reason.message : "Không tải được từ vựng.");
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [account?.role, adminRequest, level]);

  const resetForm = () => {
    setEditingId(null);
    setWord("");
    setReading("");
    setMeaning("");
    setExample("");
    setTranslation("");
  };

  const editWord = (item: VocabularyWord) => {
    setEditingId(item.id);
    setLessonNumber(item.lessonNumber);
    setWord(item.word);
    setReading(item.reading);
    setMeaning(item.meaning);
    setExample(item.example);
    setTranslation(item.translation);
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
      const saved = await adminRequest<VocabularyWord>(
        editingId ? `vocabulary/${editingId}` : "vocabulary",
        editingId ? "PUT" : "POST",
        { level, lessonNumber, word, reading, meaning, example, translation },
      );
      setWords((current) => wasEditing
        ? current.map((item) => item.id === saved.id ? saved : item)
        : [...current, saved]);
      resetForm();
      setNotice(wasEditing ? "Đã cập nhật từ vựng." : "Đã thêm từ vựng.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Không thể lưu từ vựng.");
    } finally {
      setSaving(false);
    }
  };

  const removeWord = async (item: VocabularyWord) => {
    if (!window.confirm(`Xóa từ “${item.word}” khỏi ${item.level} bài ${item.lessonNumber}?`)) return;
    setError("");
    setNotice("");
    try {
      await adminRequest<{ deleted: boolean }>(`vocabulary/${item.id}`, "DELETE");
      setWords((current) => current.filter((wordItem) => wordItem.id !== item.id));
      if (editingId === item.id) resetForm();
      setNotice("Đã xóa từ vựng.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Không thể xóa từ vựng.");
    }
  };

  if (account?.role !== "ADMIN") {
    return (
      <>
        <Head title="Quản trị từ vựng JLPT" sub="Chỉ tài khoản ADMIN mới có thể quản lý từ vựng." />
        <Link to={`/${meta.code}/account`} className="font-bold text-[var(--acc)]">Đến trang tài khoản</Link>
      </>
    );
  }

  const lessonNumbers = [...new Set(words.map((item) => item.lessonNumber))].sort((a, b) => a - b);
  const lessonWords = words.filter((item) => item.lessonNumber === lessonNumber);

  return (
    <>
      <Head title="Quản trị từ vựng JLPT" sub="Tự nhập, chỉnh sửa hoặc xóa từ theo cấp độ và số bài." />
      <div className="mb-5 flex flex-wrap gap-3">
        <Link to={`/${meta.code}/admin`} className="font-bold text-[var(--acc)]">Quản lý bài học</Link>
        <Link to="/ja/path" className="font-bold text-[var(--acc)]">Xem lộ trình JLPT</Link>
      </div>

      <div className="mb-5 grid grid-cols-5 gap-2" role="group" aria-label="Chọn cấp độ JLPT">
        {LEVELS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={level === item}
            disabled={saving}
            onClick={() => {
              setLevel(item);
              setSearchParams({ level: item, lesson: "1" }, { replace: true });
              setLessonNumber(1);
              resetForm();
              setNotice("");
            }}
            className={`min-h-11 cursor-pointer rounded-lg border px-2 text-sm font-bold disabled:cursor-default disabled:opacity-50 ${
              level === item
                ? "border-[var(--acc)] bg-[var(--acc)] text-[var(--onacc)]"
                : "border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap items-end gap-3">
        <label className="grid gap-1 text-sm font-semibold">
          Số bài {level}
          <input
            required
            type="number"
            min={1}
            max={2147483647}
            value={lessonNumber}
            disabled={saving}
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
            disabled={saving}
            onClick={() => {
              setLessonNumber(lesson);
              setSearchParams({ level, lesson: String(lesson) }, { replace: true });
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
        <h2 className="text-lg font-bold">{editingId ? "Chỉnh sửa từ vựng" : `Thêm từ vựng · ${level} · Bài ${lessonNumber}`}</h2>
        <label className="grid gap-1 text-sm font-semibold">
          Từ / cụm từ tiếng Nhật
          <input required maxLength={120} value={word} onChange={(event) => setWord(event.target.value)} className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3" />
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          Cách đọc
          <input maxLength={160} value={reading} onChange={(event) => setReading(event.target.value)} className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3" />
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          Nghĩa tiếng Việt
          <input required maxLength={300} value={meaning} onChange={(event) => setMeaning(event.target.value)} className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3" />
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          Câu ví dụ (không bắt buộc)
          <input maxLength={500} value={example} onChange={(event) => setExample(event.target.value)} className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3" />
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          Dịch câu ví dụ (không bắt buộc)
          <input maxLength={500} value={translation} onChange={(event) => setTranslation(event.target.value)} className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3" />
        </label>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={saving || loading || lessonNumber < 1}
            className="min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] disabled:opacity-50"
          >
            {saving ? "Đang lưu..." : editingId ? "Lưu thay đổi" : "Thêm từ"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="min-h-11 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 font-bold">
              Hủy chỉnh sửa
            </button>
          )}
        </div>
      </form>

      <section>
        <h2 className="mb-3 text-lg font-bold">{level} · Từ vựng bài {lessonNumber}</h2>
        {loading ? <p className="text-sm text-[var(--mut)]">Đang tải...</p> : error ? null : lessonWords.length === 0 ? (
          <p className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">Bài này chưa có từ vựng; bạn có thể thêm bằng biểu mẫu phía trên.</p>
        ) : (
          <div className="grid gap-2">
            {lessonWords.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--card)] p-3">
                <div className="min-w-0">
                  <b className="block truncate">{item.word} <span className="font-normal text-[var(--mut)]">{item.reading}</span></b>
                  <span className="text-sm text-[var(--mut)]">{item.meaning}</span>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button type="button" disabled={saving} onClick={() => editWord(item)} className="min-h-10 cursor-pointer rounded-lg border border-[var(--line)] px-3 text-sm font-bold hover:border-[var(--acc)] disabled:cursor-default disabled:opacity-50">Sửa</button>
                  <button type="button" disabled={saving} onClick={() => removeWord(item)} className="min-h-10 cursor-pointer rounded-lg border border-[var(--line)] px-3 text-sm font-bold text-[var(--bad)] hover:border-[var(--bad)] disabled:cursor-default disabled:opacity-50">Xóa</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
