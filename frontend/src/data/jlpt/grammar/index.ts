import { N5_GRAMMAR_SUMMARIES, getN5GrammarLesson } from "./n5";
import { N4_GRAMMAR_SUMMARIES, getN4GrammarLesson } from "./n4";

export { N5_GRAMMAR_SUMMARIES, getN5GrammarLesson, N4_GRAMMAR_SUMMARIES, getN4GrammarLesson };

export function getGrammarSummaries(level: "N5" | "N4") {
  return level === "N5" ? N5_GRAMMAR_SUMMARIES : N4_GRAMMAR_SUMMARIES;
}

export function getGrammarLesson(level: "N5" | "N4", lessonNumber: number) {
  return level === "N5" ? getN5GrammarLesson(lessonNumber) : getN4GrammarLesson(lessonNumber);
}