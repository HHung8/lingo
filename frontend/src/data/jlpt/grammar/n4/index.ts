import type { JlptContentLesson, JlptContentSummary } from "../../../../types";
import lesson26 from "./lesson-26";

const lessons: JlptContentLesson[] = [lesson26];

export const N4_GRAMMAR_SUMMARIES: JlptContentSummary[] = lessons.map((lesson) => ({
  id: lesson.id,
  level: lesson.level,
  category: lesson.category,
  lessonNumber: lesson.lessonNumber,
  title: lesson.title,
  hasAudio: false,
}));

export function getN4GrammarLesson(lessonNumber: number) {
  return lessons.find((lesson) => lesson.lessonNumber === lessonNumber) ?? null;
}