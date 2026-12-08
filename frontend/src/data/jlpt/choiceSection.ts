import type { ExerciseSection } from "../../types";

export type ChoiceItem = { prompt: string; options: string[]; answerIndex: number; explanation: string };

export function choiceSection(title: string, items: ChoiceItem[]): ExerciseSection {
  return {
    kind: "multipleChoice",
    title,
    passage: "",
    questions: items.map((q, index) => ({
      id: `q${index + 1}`,
      prompt: q.prompt,
      options: q.options,
      answerIndex: q.answerIndex,
      answer: q.options[q.answerIndex],
      acceptedAnswers: [q.options[q.answerIndex]],
      tokens: [] as string[],
      explanation: q.explanation,
    })),
  };
}