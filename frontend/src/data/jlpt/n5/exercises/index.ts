import type { JlptContentLesson, JlptContentSummary } from "../../../../types";
import lesson01 from "./lesson-01";

const lessons: JlptContentLesson[] = [lesson01];

export const N5_EXERCISE_SUMMARIES: JlptContentSummary[] = lessons.map((lesson) => ({
  id: lesson.id,
  level: lesson.level,
  category: lesson.category,
  lessonNumber: lesson.lessonNumber,
  title: lesson.title,
  hasAudio: false,
}));

export function getN5ExerciseLesson(lessonNumber: number) {
  return lessons.find((lesson) => lesson.lessonNumber === lessonNumber) ?? null;
}
