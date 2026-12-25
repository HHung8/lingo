import type { JlptContentLesson, JlptContentSummary } from "../../../../types";
import lesson01 from "./lesson-1";
import lesson02 from "./lesson-2";
import lesson03 from "./lesson-3";
import lesson04 from "./lesson-4";
import lesson05 from "./lesson-5";
import lesson06 from "./lesson-6";
import lesson07 from "./lesson-7";
import lesson08 from "./lesson-8";
import lesson09 from "./lesson-9";
import lesson10 from "./lesson-10";
import lesson11 from "./lesson-11";
import lesson12 from "./lesson-12";
import lesson13 from "./lesson-13";
import lesson14 from "./lesson-14";
import lesson15 from "./lesson-15";
import lesson16 from "./lesson-16";
import lesson17 from "./lesson-17";
import lesson18 from "./lesson-18";
import lesson19 from "./lesson-19";
import lesson20 from "./lesson-20";
import lesson21 from "./lesson-21";


const lessons: JlptContentLesson[] = [lesson01, lesson02, lesson03, lesson04, lesson05, lesson06, lesson06, lesson07, lesson08, lesson09, lesson10, lesson11, lesson12, lesson13, lesson14, lesson15, lesson16, lesson17, lesson18, lesson19, lesson20, lesson21];

export const N4_LISTENING_SUMMARIES: JlptContentSummary[] = lessons.map((lesson) => ({
  id: lesson.id,
  level: lesson.level,
  category: lesson.category,
  lessonNumber: lesson.lessonNumber,
  title: lesson.title,
  hasAudio: Boolean(lesson.audioUrl),
}));

export function getN4ListeningLesson(lessonNumber: number) {
  return lessons.find((lesson) => lesson.lessonNumber === lessonNumber) ?? null;
}