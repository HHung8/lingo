import type { JlptContentLesson, JlptContentSummary } from "../../../types";
import lesson01 from "./n5/lesson-01";

const lessons: JlptContentLesson[] = [lesson01];

export const N5_READING_SUMMARIES: JlptContentSummary[] = lessons.map((lesson) => ({
  id: lesson.id,
  level: lesson.level,
  category: lesson.category,
  lessonNumber: lesson.lessonNumber,
  title: lesson.title,
  hasAudio: false,
}));

export function getN5ReadingLesson(lessonNumber: number) {
  return lessons.find((lesson) => lesson.lessonNumber === lessonNumber) ?? null;
}
