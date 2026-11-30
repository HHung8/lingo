import { useState } from "react";
import type { ExerciseKind, ExerciseQuestion, ExerciseSection, ExerciseSet } from "../types";

const KIND_LABELS: Record<ExerciseKind, string> = {
  multipleChoice: "Chọn đáp án",
  fillBlank: "Điền từ",
  sentenceOrder: "Sắp xếp câu",
  translation: "Dịch câu",
  reading: "Đọc hiểu",
};

const KIND_OPTIONS = Object.entries(KIND_LABELS) as [ExerciseKind, string][];
const inputClass = "min-h-11 w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3";
const textAreaClass = "w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] p-3 leading-6";

function emptyQuestion(): ExerciseQuestion {
  return {
    prompt: "",
    options: ["", "", "", ""],
    answerIndex: 0,
    answer: "",
    acceptedAnswers: [],
    tokens: [],
    explanation: "",
  };
}

function parseLines(value: string) {
  return value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
}

function parseTokens(value: string) {
  return value.split(/\s*\/\s*|\r?\n/).map((token) => token.trim()).filter(Boolean);
}

export default function ExerciseEditor({
  value,
  onChange,
  disabled = false,
}: {
  value: ExerciseSet;
  onChange: (next: ExerciseSet) => void;
  disabled?: boolean;
}) {
  const [newKind, setNewKind] = useState<ExerciseKind>("multipleChoice");
  const sections = value.sections ?? [];

  const updateSection = (sectionIndex: number, patch: Partial<ExerciseSection>) => {
    onChange({
      sections: sections.map((section, index) => index === sectionIndex ? { ...section, ...patch } : section),
    });
  };

  const updateQuestion = (sectionIndex: number, questionIndex: number, patch: Partial<ExerciseQuestion>) => {
    onChange({
      sections: sections.map((section, index) => index !== sectionIndex
        ? section
        : {
          ...section,
          questions: section.questions.map((question, itemIndex) => itemIndex === questionIndex
            ? { ...question, ...patch }
            : question),
        }),
    });
  };

  const addSection = () => {
    const title = `Dạng ${sections.length + 1} · ${KIND_LABELS[newKind]}`;
    onChange({
      sections: [...sections, {
        kind: newKind,
        title,
        passage: "",
        questions: [emptyQuestion()],
      }],
    });
  };

  return (
    <section className="grid gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5">
      <div>
        <h3 className="text-lg font-bold">Các dạng bài tập</h3>
        <p className="mt-1 text-sm text-[var(--mut)]">
          Chọn dạng rồi bấm “Thêm dạng bài”. Mở dạng và câu hỏi để nhập nội dung, đáp án; cuối cùng bấm “Thêm bài” hoặc “Lưu thay đổi”.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <select
          value={newKind}
          disabled={disabled}
          onChange={(event) => setNewKind(event.target.value as ExerciseKind)}
          className="min-h-11 min-w-48 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3"
          aria-label="Loại dạng bài mới"
        >
          {KIND_OPTIONS.map(([kind, label]) => <option key={kind} value={kind}>{label}</option>)}
        </select>
        <button
          type="button"
          disabled={disabled}
          onClick={addSection}
          className="min-h-11 cursor-pointer rounded-lg border border-[var(--acc)] bg-[var(--acc)] px-4 font-bold text-[var(--onacc)] disabled:opacity-50"
        >
          Thêm dạng bài
        </button>
      </div>

      {sections.length === 0 ? (
        <p className="rounded-xl bg-[var(--card)] p-4 text-sm text-[var(--mut)]">
          Chưa có dạng bài nào. Thêm một dạng để bắt đầu nhập câu hỏi.
        </p>
      ) : sections.map((section, sectionIndex) => (
        <details key={sectionIndex} className="rounded-xl border border-[var(--line)] bg-[var(--card)]">
          <summary className="cursor-pointer px-4 py-3 font-bold">
            {section.title || `${KIND_LABELS[section.kind]} · ${section.questions.length} câu`}
          </summary>
          <div className="grid gap-4 border-t border-[var(--line)] p-4">
            <div className="flex flex-wrap items-end gap-3">
              <label className="grid min-w-56 flex-1 gap-1 text-sm font-semibold">
                Tên dạng
                <input
                  value={section.title}
                  disabled={disabled}
                  onChange={(event) => updateSection(sectionIndex, { title: event.target.value })}
                  className={inputClass}
                />
              </label>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onChange({ sections: sections.filter((_, index) => index !== sectionIndex) })}
                className="min-h-11 cursor-pointer rounded-lg border border-[var(--bad)] px-3 text-sm font-bold text-[var(--bad)] disabled:opacity-50"
              >
                Xóa dạng
              </button>
            </div>

            {section.kind === "reading" && (
              <label className="grid gap-1 text-sm font-semibold">
                Đoạn văn đọc hiểu
                <textarea
                  rows={5}
                  value={section.passage}
                  disabled={disabled}
                  onChange={(event) => updateSection(sectionIndex, { passage: event.target.value })}
                  className={textAreaClass}
                />
              </label>
            )}

            {section.questions.map((question, questionIndex) => (
              <details key={questionIndex} className="rounded-xl border border-[var(--line)] p-3">
                <summary className="cursor-pointer font-semibold">
                  Câu {questionIndex + 1}{question.prompt ? ` · ${question.prompt}` : " · Chưa nhập nội dung"}
                </summary>
                <div className="mt-3 grid gap-3">
                  <label className="grid gap-1 text-sm font-semibold">
                    Nội dung câu hỏi
                    <textarea
                      rows={2}
                      value={question.prompt}
                      disabled={disabled}
                      onChange={(event) => updateQuestion(sectionIndex, questionIndex, { prompt: event.target.value })}
                      className={textAreaClass}
                    />
                  </label>

                  {(section.kind === "multipleChoice" || section.kind === "reading") && (
                    <fieldset className="grid gap-2">
                      <legend className="mb-1 text-sm font-semibold">Các lựa chọn · chọn đáp án đúng</legend>
                      {question.options.map((option, optionIndex) => (
                        <div key={optionIndex} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name={`answer-${sectionIndex}-${questionIndex}`}
                            checked={question.answerIndex === optionIndex}
                            disabled={disabled}
                            onChange={() => updateQuestion(sectionIndex, questionIndex, { answerIndex: optionIndex })}
                            aria-label={`Chọn lựa chọn ${optionIndex + 1} làm đáp án đúng`}
                          />
                          <span className="w-6 text-sm font-bold">{String.fromCharCode(65 + optionIndex)}.</span>
                          <input
                            value={option}
                            disabled={disabled}
                            onChange={(event) => updateQuestion(sectionIndex, questionIndex, {
                              options: question.options.map((item, index) => index === optionIndex ? event.target.value : item),
                            })}
                            className={inputClass}
                            aria-label={`Lựa chọn ${optionIndex + 1}`}
                          />
                          {question.options.length > 2 && (
                            <button
                              type="button"
                              disabled={disabled}
                              onClick={() => {
                                const options = question.options.filter((_, index) => index !== optionIndex);
                                const answerIndex = question.answerIndex >= options.length
                                  ? options.length - 1
                                  : question.answerIndex > optionIndex ? question.answerIndex - 1 : question.answerIndex;
                                updateQuestion(sectionIndex, questionIndex, { options, answerIndex });
                              }}
                              className="min-h-10 cursor-pointer px-2 text-[var(--bad)] disabled:opacity-50"
                              aria-label={`Xóa lựa chọn ${optionIndex + 1}`}
                            >
                              ×
                            </button>
                          )}
                        </div>
                      ))}
                      {question.options.length < 8 && (
                        <button
                          type="button"
                          disabled={disabled}
                          onClick={() => updateQuestion(sectionIndex, questionIndex, { options: [...question.options, ""] })}
                          className="justify-self-start text-sm font-bold text-[var(--acc)] disabled:opacity-50"
                        >
                          + Thêm lựa chọn
                        </button>
                      )}
                    </fieldset>
                  )}

                  {section.kind === "sentenceOrder" && (
                    <>
                      <label className="grid gap-1 text-sm font-semibold">
                        Từ / cụm từ để sắp xếp
                        <textarea
                          rows={2}
                          value={question.tokens.join(" / ")}
                          disabled={disabled}
                          onChange={(event) => updateQuestion(sectionIndex, questionIndex, { tokens: parseTokens(event.target.value) })}
                          className={textAreaClass}
                          placeholder="学生 / わたし / です / は"
                        />
                      </label>
                      <label className="grid gap-1 text-sm font-semibold">
                        Câu hoàn chỉnh
                        <input
                          value={question.answer}
                          disabled={disabled}
                          onChange={(event) => updateQuestion(sectionIndex, questionIndex, { answer: event.target.value })}
                          className={inputClass}
                        />
                      </label>
                    </>
                  )}

                  {(section.kind === "fillBlank" || section.kind === "translation") && (
                    <>
                      <label className="grid gap-1 text-sm font-semibold">
                        Đáp án mẫu
                        <input
                          value={question.answer}
                          disabled={disabled}
                          onChange={(event) => updateQuestion(sectionIndex, questionIndex, { answer: event.target.value })}
                          className={inputClass}
                        />
                      </label>
                      <label className="grid gap-1 text-sm font-semibold">
                        Đáp án được chấp nhận khác (mỗi dòng một đáp án, không bắt buộc)
                        <textarea
                          rows={2}
                          value={question.acceptedAnswers.join("\n")}
                          disabled={disabled}
                          onChange={(event) => updateQuestion(sectionIndex, questionIndex, { acceptedAnswers: parseLines(event.target.value) })}
                          className={textAreaClass}
                        />
                      </label>
                    </>
                  )}

                  <label className="grid gap-1 text-sm font-semibold">
                    Giải thích (không bắt buộc)
                    <textarea
                      rows={2}
                      value={question.explanation}
                      disabled={disabled}
                      onChange={(event) => updateQuestion(sectionIndex, questionIndex, { explanation: event.target.value })}
                      className={textAreaClass}
                    />
                  </label>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => updateSection(sectionIndex, { questions: [...section.questions, emptyQuestion()] })}
                      className="min-h-10 cursor-pointer rounded-lg border border-[var(--line)] px-3 text-sm font-bold disabled:opacity-50"
                    >
                      + Thêm câu
                    </button>
                    <button
                      type="button"
                      disabled={disabled || section.questions.length <= 1}
                      onClick={() => updateSection(sectionIndex, {
                        questions: section.questions.filter((_, index) => index !== questionIndex),
                      })}
                      className="min-h-10 cursor-pointer rounded-lg border border-[var(--bad)] px-3 text-sm font-bold text-[var(--bad)] disabled:opacity-50"
                    >
                      Xóa câu
                    </button>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </details>
      ))}
    </section>
  );
}
