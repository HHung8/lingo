import { useState } from "react";
import type { ExerciseQuestion, ExerciseSection, ExerciseSet } from "../types";

type AnswerState = {
  value: string | number | number[];
  checked: boolean;
  correct: boolean;
};

function answerKey(sectionIndex: number, questionIndex: number) {
  return `${sectionIndex}:${questionIndex}`;
}

function initialValue(section: ExerciseSection): AnswerState["value"] {
  if (section.kind === "multipleChoice" || section.kind === "reading") return -1;
  if (section.kind === "sentenceOrder") return [];
  return "";
}

function normalizeText(value: string) {
  return value.normalize("NFKC").trim().replace(/\s+/g, " ").replace(/[。．.!?？]+$/u, "").toLocaleLowerCase();
}

function checkAnswer(section: ExerciseSection, question: ExerciseQuestion, value: AnswerState["value"]) {
  if (section.kind === "multipleChoice" || section.kind === "reading") {
    return value === question.answerIndex;
  }
  if (section.kind === "sentenceOrder") {
    if (!Array.isArray(value)) return false;
    const actual = value.map((index) => question.tokens[index] ?? "").join("").replace(/\s/g, "");
    return actual === question.answer.replace(/\s/g, "");
  }
  if (typeof value !== "string") return false;
  const accepted = [question.answer, ...question.acceptedAnswers];
  return accepted.some((answer) => normalizeText(value) === normalizeText(answer));
}

function answerText(section: ExerciseSection, question: ExerciseQuestion) {
  if (section.kind === "multipleChoice" || section.kind === "reading") {
    return question.options[question.answerIndex] ?? "";
  }
  return question.answer;
}

export default function ExerciseRunner({
  exerciseSet,
  onFinish,
}: {
  exerciseSet: ExerciseSet;
  onFinish?: () => void;
}) {
  const sections = exerciseSet.sections;
  const [activeSection, setActiveSection] = useState(0);
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerState>>({});
  const [finished, setFinished] = useState(false);

  const allQuestions = sections.flatMap((section, sectionIndex) =>
    section.questions.map((question, questionIndex) => ({ section, question, sectionIndex, questionIndex })),
  );
  const total = allQuestions.length;
  const answered = allQuestions.filter(({ sectionIndex, questionIndex }) =>
    answers[answerKey(sectionIndex, questionIndex)]?.checked,
  ).length;
  const correctCount = allQuestions.filter(({ sectionIndex, questionIndex }) => {
    const state = answers[answerKey(sectionIndex, questionIndex)];
    return state?.checked && state.correct;
  }).length;
  const currentSection = sections[activeSection];
  const currentQuestion = currentSection?.questions[activeQuestion];

  if (!currentSection || !currentQuestion || total === 0) {
    return <p className="text-sm text-[var(--mut)]">Bài tập chưa có câu hỏi.</p>;
  }

  const currentKey = answerKey(activeSection, activeQuestion);
  const currentAnswer = answers[currentKey] ?? {
    value: initialValue(currentSection),
    checked: false,
    correct: false,
  };
  const firstQuestionNumber = sections
    .slice(0, activeSection)
    .reduce((count, section) => count + section.questions.length, 0);
  const questionNumber = firstQuestionNumber + activeQuestion + 1;
  const sectionStartNumber = firstQuestionNumber + 1;
  const sectionEndNumber = firstQuestionNumber + currentSection.questions.length;

  const updateCurrentValue = (value: AnswerState["value"]) => {
    setAnswers((previous) => ({
      ...previous,
      [currentKey]: { value, checked: false, correct: false },
    }));
  };

  const checkCurrentAnswer = () => {
    setAnswers((previous) => ({
      ...previous,
      [currentKey]: {
        value: currentAnswer.value,
        checked: true,
        correct: checkAnswer(currentSection, currentQuestion, currentAnswer.value),
      },
    }));
  };

  const goToQuestion = (sectionIndex: number, questionIndex: number) => {
    setFinished(false);
    setActiveSection(sectionIndex);
    setActiveQuestion(questionIndex);
  };

  const goPrevious = () => {
    if (activeQuestion > 0) {
      goToQuestion(activeSection, activeQuestion - 1);
    } else if (activeSection > 0) {
      goToQuestion(activeSection - 1, sections[activeSection - 1].questions.length - 1);
    }
  };

  const goNext = () => {
    if (activeQuestion < currentSection.questions.length - 1) {
      goToQuestion(activeSection, activeQuestion + 1);
      return;
    }
    if (activeSection < sections.length - 1) {
      goToQuestion(activeSection + 1, 0);
      return;
    }
    const firstUnanswered = allQuestions.find(({ sectionIndex, questionIndex }) =>
      !answers[answerKey(sectionIndex, questionIndex)]?.checked,
    );
    if (firstUnanswered) {
      goToQuestion(firstUnanswered.sectionIndex, firstUnanswered.questionIndex);
    } else {
      setFinished(true);
      onFinish?.();
    }
  };

  const restart = () => {
    setAnswers({});
    setActiveSection(0);
    setActiveQuestion(0);
    setFinished(false);
  };

  if (finished) {
    const wrongAnswers = allQuestions.filter(({ sectionIndex, questionIndex }) => {
      const state = answers[answerKey(sectionIndex, questionIndex)];
      return state?.checked && !state.correct;
    });

    return (
      <div className="grid gap-5">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5 text-center sm:p-7">
          <p className="text-sm font-bold text-[var(--mut)]">Hoàn thành bài tập</p>
          <p className="mt-2 text-4xl font-extrabold text-[var(--acc)]">{correctCount} / {total}</p>
          <p className="mt-2 text-sm text-[var(--mut)]">Câu trả lời đúng</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {sections.map((section, sectionIndex) => {
            const sectionAnswers = section.questions.map((_, questionIndex) =>
              answers[answerKey(sectionIndex, questionIndex)],
            );
            const sectionCorrect = sectionAnswers.filter((answer) => answer?.correct).length;
            return (
              <div key={sectionIndex} className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-3">
                <b>{section.title}</b>
                <p className="text-sm text-[var(--mut)]">{sectionCorrect} / {section.questions.length} câu đúng</p>
              </div>
            );
          })}
        </div>
        {wrongAnswers.length > 0 && (
          <section className="grid gap-3">
            <h2 className="text-lg font-bold">Câu cần ôn lại</h2>
            {wrongAnswers.map(({ section, question, sectionIndex, questionIndex }) => (
              <div key={answerKey(sectionIndex, questionIndex)} className="rounded-xl border border-[var(--bad)] bg-[var(--badbg)] p-4">
                <p className="font-semibold">{question.prompt}</p>
                <p className="mt-2 text-sm">
                  Đáp án: <b>{answerText(section, question)}</b>
                </p>
                {question.explanation && <p className="mt-1 text-sm text-[var(--mut)]">{question.explanation}</p>}
              </div>
            ))}
          </section>
        )}
        <button
          type="button"
          onClick={restart}
          className="min-h-12 cursor-pointer justify-self-start rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)]"
        >
          Làm lại bài
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {sections.map((section, sectionIndex) => {
          const sectionAnswered = section.questions.filter((_, questionIndex) =>
            answers[answerKey(sectionIndex, questionIndex)]?.checked,
          ).length;
          return (
            <button
              key={sectionIndex}
              type="button"
              aria-pressed={activeSection === sectionIndex}
              onClick={() => goToQuestion(sectionIndex, 0)}
              className={`min-h-16 rounded-xl border px-3 py-2 text-left text-sm transition-colors motion-reduce:transition-none ${
                activeSection === sectionIndex
                  ? "border-[var(--acc)] bg-[var(--acc)] text-[var(--onacc)]"
                  : "border-[var(--line)] bg-[var(--bg)] hover:border-[var(--acc)]"
              }`}
            >
              <span className="block font-bold">{section.title}</span>
              <span className={activeSection === sectionIndex ? "text-xs opacity-80" : "text-xs text-[var(--mut)]"}>
                {sectionAnswered}/{section.questions.length} câu
              </span>
            </button>
          );
        })}
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between gap-3 text-sm text-[var(--mut)]">
          <span>{currentSection.title} · Câu {activeQuestion + 1}/{currentSection.questions.length}</span>
          <span>{answered}/{total} đã làm</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[var(--line)]" role="progressbar" aria-label="Tiến độ bài tập" aria-valuemin={0} aria-valuemax={total} aria-valuenow={answered}>
          <div className="h-full rounded-full bg-[var(--acc)] transition-[width] motion-reduce:transition-none" style={{ width: `${Math.round((answered / total) * 100)}%` }} />
        </div>
      </div>

      {currentSection.kind === "reading" && (
        <details open className="rounded-xl border border-sky-500 bg-sky-500/10 p-4">
          <summary className="cursor-pointer font-bold">Đoạn văn đọc hiểu</summary>
          <p className="mt-3 whitespace-pre-wrap leading-7">{currentSection.passage}</p>
        </details>
      )}

      <section className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--card)] px-3 py-1 text-sm font-bold text-[var(--acc)]">
            Câu {questionNumber}
          </span>
          <span className="text-sm text-[var(--mut)]">{sectionStartNumber}–{sectionEndNumber} / {total}</span>
        </div>
        <h2 className="whitespace-pre-wrap font-[var(--disp)] text-xl font-bold leading-relaxed sm:text-2xl">
          {currentQuestion.prompt}
        </h2>

        {(currentSection.kind === "multipleChoice" || currentSection.kind === "reading") && (
          <div className="mt-5 grid gap-2.5">
            {currentQuestion.options.map((option, optionIndex) => {
              const selected = currentAnswer.value === optionIndex;
              const correctOption = currentAnswer.checked && optionIndex === currentQuestion.answerIndex;
              const wrongSelection = currentAnswer.checked && selected && !currentAnswer.correct;
              return (
                <button
                  key={optionIndex}
                  type="button"
                  disabled={currentAnswer.checked}
                  aria-pressed={selected}
                  onClick={() => updateCurrentValue(optionIndex)}
                  className={`min-h-12 rounded-xl border px-4 py-3 text-left transition-colors motion-reduce:transition-none disabled:cursor-default ${
                    correctOption
                      ? "border-[var(--ok)] bg-[var(--okbg)]"
                      : wrongSelection
                        ? "border-[var(--bad)] bg-[var(--badbg)]"
                        : selected
                          ? "border-[var(--acc)] bg-[var(--card)]"
                          : "border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"
                  }`}
                >
                  <span className="mr-2 font-bold text-[var(--acc)]">{String.fromCharCode(65 + optionIndex)}.</span>
                  {option}
                </button>
              );
            })}
          </div>
        )}

        {(currentSection.kind === "fillBlank" || currentSection.kind === "translation") && (
          <label className="mt-5 grid gap-2 text-sm font-semibold">
            {currentSection.kind === "translation" ? "Câu trả lời bằng tiếng Nhật" : "Điền đáp án"}
            {currentSection.kind === "translation" ? (
              <textarea
                rows={3}
                value={typeof currentAnswer.value === "string" ? currentAnswer.value : ""}
                disabled={currentAnswer.checked}
                onChange={(event) => updateCurrentValue(event.target.value)}
                className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-3 text-base font-normal"
              />
            ) : (
              <input
                value={typeof currentAnswer.value === "string" ? currentAnswer.value : ""}
                disabled={currentAnswer.checked}
                onChange={(event) => updateCurrentValue(event.target.value)}
                className="min-h-12 rounded-xl border border-[var(--line)] bg-[var(--card)] px-3 text-base font-normal"
              />
            )}
          </label>
        )}

        {currentSection.kind === "sentenceOrder" && (
          <div className="mt-5 grid gap-4">
            <div className="min-h-14 rounded-xl border border-dashed border-[var(--line)] bg-[var(--card)] p-3">
              <span className="mr-2 text-xs font-bold uppercase text-[var(--mut)]">Câu của bạn</span>
              <span className="font-[var(--disp)] text-lg">
                {Array.isArray(currentAnswer.value)
                  ? currentAnswer.value.map((index) => currentQuestion.tokens[index] ?? "").join("")
                  : ""}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {currentQuestion.tokens.map((token, tokenIndex) => {
                const selected = Array.isArray(currentAnswer.value) && currentAnswer.value.includes(tokenIndex);
                return (
                  <button
                    key={tokenIndex}
                    type="button"
                    disabled={currentAnswer.checked || selected}
                    onClick={() => {
                      const selectedTokens = Array.isArray(currentAnswer.value) ? currentAnswer.value : [];
                      updateCurrentValue([...selectedTokens, tokenIndex]);
                    }}
                    className="min-h-11 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 font-[var(--disp)] text-lg disabled:opacity-40"
                  >
                    {token}
                  </button>
                );
              })}
            </div>
            {Array.isArray(currentAnswer.value) && currentAnswer.value.length > 0 && !currentAnswer.checked && (
              <button
                type="button"
                onClick={() => updateCurrentValue([])}
                className="justify-self-start text-sm font-bold text-[var(--acc)]"
              >
                Xóa và làm lại
              </button>
            )}
          </div>
        )}

        {currentAnswer.checked && (
          <div className={`mt-5 rounded-xl p-4 ${currentAnswer.correct ? "bg-[var(--okbg)]" : "bg-[var(--badbg)]"}`} role="status">
            <b className={currentAnswer.correct ? "text-[var(--ok)]" : "text-[var(--bad)]"}>
              {currentAnswer.correct ? "Chính xác!" : "Chưa đúng"}
            </b>
            {!currentAnswer.correct && (
              <p className="mt-1">Đáp án: <b>{answerText(currentSection, currentQuestion)}</b></p>
            )}
            {currentQuestion.explanation && <p className="mt-1">{currentQuestion.explanation}</p>}
          </div>
        )}

        <div className="mt-5 flex flex-wrap justify-between gap-3">
          <button
            type="button"
            disabled={activeSection === 0 && activeQuestion === 0}
            onClick={goPrevious}
            className="min-h-11 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 font-bold disabled:cursor-default disabled:opacity-50"
          >
            Câu trước
          </button>
          {!currentAnswer.checked ? (
            <button
              type="button"
              disabled={
                (typeof currentAnswer.value === "string" && !currentAnswer.value.trim())
                || (typeof currentAnswer.value === "number" && currentAnswer.value < 0)
                || (Array.isArray(currentAnswer.value) && currentAnswer.value.length !== currentQuestion.tokens.length)
              }
              onClick={checkCurrentAnswer}
              className="min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] disabled:cursor-default disabled:opacity-50"
            >
              Kiểm tra
            </button>
          ) : (
            <button
              type="button"
              onClick={goNext}
              className="min-h-11 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)]"
            >
              {activeSection === sections.length - 1 && activeQuestion === currentSection.questions.length - 1
                ? answered === total ? "Xem kết quả" : "Tiếp tục câu chưa làm"
                : "Câu tiếp theo"}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
