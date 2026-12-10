import type { JlptContentLesson, JlptContentSummary } from "../../../types";
import lesson01 from "./n5/lesson-01";
import lesson02 from "./n5/lesson-02";
import lesson03 from "./n5/lesson-03";
import lesson04 from "./n5/lesson-04";
import lesson05 from "./n5/lesson-05";

const lessons: JlptContentLesson[] = [lesson01, lesson02, lesson03, lesson04, lesson05];

export const N5_LISTENING_SUMMARIES: JlptContentSummary[] = lessons.map((lesson) => ({
  id: lesson.id,
  level: lesson.level,
  category: lesson.category,
  lessonNumber: lesson.lessonNumber,
  title: lesson.title,
  hasAudio: Boolean(lesson.audioUrl),
}));

export function getN5ListeningLesson(lessonNumber: number) {
  return lessons.find((lesson) => lesson.lessonNumber === lessonNumber) ?? null;
}