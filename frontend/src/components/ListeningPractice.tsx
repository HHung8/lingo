import { useState } from "react";
import ExerciseRunner from "./ExerciseRunner";
import type { JlptContentLesson } from "../types";

export default function ListeningPractice({ lesson }: { lesson: JlptContentLesson }) {
  const [transcriptVisible, setTranscriptVisible] = useState(false);
  const sections = lesson.exerciseSet?.sections ?? [];
  const hasQuestions = sections.some((section) => section.questions.length > 0);

  return (
    <div className="grid gap-5">
      {lesson.audioUrl ? (
        <audio controls preload="none" src={lesson.audioUrl} className="w-full">
          Trình duyệt của bạn không hỗ trợ phát audio.
        </audio>
      ) : (
        <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--bg)] p-4 text-sm" role="status">
          <p className="font-bold">Audio chưa được thêm.</p>
          <p className="mt-1 text-[var(--mut)]">Khi có file, thêm đường dẫn audio vào bài nghe để người học có thể bắt đầu.</p>
        </div>
      )}

      {hasQuestions ? (
        <>
          <p className="text-sm text-[var(--mut)]">Nghe và trả lời các câu hỏi. Transcript sẽ mở sau khi hoàn thành.</p>
          <ExerciseRunner
            exerciseSet={{ sections }}
            onFinish={() => setTranscriptVisible(true)}
          />
        </>
      ) : (
        <div className="grid gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-sm">
          <p className="text-[var(--mut)]">Bài này chưa có câu hỏi nghe hiểu. Bạn có thể xem transcript để kiểm tra nội dung.</p>
          {!transcriptVisible && (
            <button
              type="button"
              onClick={() => setTranscriptVisible(true)}
              className="min-h-10 justify-self-start cursor-pointer rounded-lg border border-[var(--acc)] px-4 font-bold text-[var(--acc)] hover:bg-[var(--card)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
            >
              Xem transcript
            </button>
          )}
        </div>
      )}

      {transcriptVisible && (
        <section className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5" aria-live="polite">
          <h2 className="mb-3 text-lg font-bold">Transcript</h2>
          {lesson.content ? (
            <p className="whitespace-pre-wrap leading-7">{lesson.content}</p>
          ) : (
            <p className="text-sm text-[var(--mut)]">Transcript chưa được thêm.</p>
          )}
        </section>
      )}
    </div>
  );
}
