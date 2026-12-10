import type { JlptContentLesson, JlptContentSummary } from "../../../../types";
import lesson26 from "./lesson-26";
import lesson27 from "./lesson-27";
import lesson28 from "./lesson-28";
import lesson29 from "./lesson-29";
import lesson30 from "./lesson-30";
import lesson31 from "./lesson-31";
import lesson32 from "./lesson-32";
import lesson33 from "./lesson-33";
import lesson34 from "./lesson-34";
import lesson35 from "./lesson-35";
import lesson36 from "./lesson-36";
import lesson37 from "./lesson-37";
import lesson38 from "./lesson-38";
import lesson39 from "./lesson-39";
import lesson40 from "./lesson-40";
import lesson41 from "./lesson-41";
import lesson42 from "./lesson-42";
import lesson43 from "./lesson-43";
import lesson44 from "./lesson-44";
import lesson45 from "./lesson-45";
import lesson46 from "./lesson-46";
import lesson47 from "./lesson-47";
import lesson48 from "./lesson-48";
import lesson49 from "./lesson-49";
import lesson50 from "./lesson-50";


const lessons: JlptContentLesson[] = [lesson26, lesson27, lesson28, lesson29, lesson30, lesson31, lesson32, lesson33, lesson34, lesson35, lesson36, lesson37, lesson38, lesson39, lesson40, lesson41, lesson42 , lesson43, lesson44, lesson45, lesson46, lesson47, lesson48, lesson49, lesson50];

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
