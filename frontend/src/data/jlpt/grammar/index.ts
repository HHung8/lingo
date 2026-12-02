import type { JlptContentLesson, JlptContentSummary } from "../../../types";
import lesson01 from "./n5/lesson-01";
import lesson02 from "./n5/lesson-02";
import lesson03 from "./n5/lesson-03";
import lesson04 from "./n5/lesson-04";
import lesson05 from "./n5/lesson-05";
import lesson06 from "./n5/lesson-06";
import lesson07 from "./n5/lesson-07";
import lesson08 from "./n5/lesson-08";
import lesson09 from "./n5/lesson-09";
import lesson10 from "./n5/lesson-10";
import lesson11 from "./n5/lesson-11";
import lesson12 from "./n5/lesson-12";
import lesson13 from "./n5/lesson-13";
import lesson14 from "./n5/lesson-14";
import lesson15 from "./n5/lesson-15";
import lesson16 from "./n5/lesson-16";
import lesson17 from "./n5/lesson-17";
import lesson18 from "./n5/lesson-18";
import lesson19 from "./n5/lesson-19";
import lesson20 from "./n5/lesson-20";
import lesson21 from "./n5/lesson-21";
import lesson22 from "./n5/lesson-22";
import lesson23 from "./n5/lesson-23";
import lesson24 from "./n5/lesson-24";
import lesson25 from "./n5/lesson-25";

const lessons: JlptContentLesson[] = [lesson01, lesson02, lesson03, lesson04, lesson05, lesson06, lesson07, lesson08, lesson09, lesson10, lesson11, lesson12, lesson13, lesson14, lesson15, lesson16, lesson17, lesson18, lesson19, lesson20, lesson21, lesson22, lesson23, lesson24, lesson25];

export const N5_GRAMMAR_SUMMARIES: JlptContentSummary[] = lessons.map((lesson) => ({
  id: lesson.id,
  level: lesson.level,
  category: lesson.category,
  lessonNumber: lesson.lessonNumber,
  title: lesson.title,
  hasAudio: false,
}));

export function getN5GrammarLesson(lessonNumber: number) {
  return lessons.find((lesson) => lesson.lessonNumber === lessonNumber) ?? null;
}
