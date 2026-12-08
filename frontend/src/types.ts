export type Lang = "ja" | "en";

/** Một thẻ từ: chữ Kanji (tiếng Nhật) hoặc từ vựng (tiếng Anh). */
export interface Card { id?: string; front: string; meaning: string; reading: string; ex: string; tr: string }
export interface Unit { j: string; t: string; s: string; st: "done" | "now" | "lock"; p?: number }
export interface Question { q: string; a: string[]; c: number; e: string }
export interface Lesson { id: string; title: string; unit: string; content: string }
export interface AdminUnit { id: string; title: string; language: Lang }
export interface AdminLesson extends Lesson { unitId: string; language: Lang }
export type JlptLevel = "N1" | "N2" | "N3" | "N4" | "N5";
export type JlptSectionCategory = "vocabulary" | "grammar" | "reading" | "listening" | "exercises";
export type JlptContentCategory = Exclude<JlptSectionCategory, "vocabulary">;
export interface VocabularyWord {
  id: string;
  level: JlptLevel;
  lessonNumber: number;
  word: string;
  reading: string;
  meaning: string;
  example: string;
  translation: string;
}
export interface JlptContentLesson {
  id: string;
  level: JlptLevel;
  category: JlptContentCategory;
  lessonNumber: number;
  title: string;
  content: string;
  audioUrl: string;
  exerciseSet?: ExerciseSet;
  reading?: ReadingContent;
  listening?: ListeningContent;
}
export interface JlptContentSummary {
  id: string;
  level: JlptLevel;
  category: JlptContentCategory;
  lessonNumber: number;
  title: string;
  hasAudio: boolean;
}
export type ExerciseKind = "multipleChoice" | "fillBlank" | "sentenceOrder" | "translation" | "reading";
export interface ExerciseQuestion {
  prompt: string;
  options: string[];
  answerIndex: number;
  answer: string;
  acceptedAnswers: string[];
  tokens: string[];
  explanation: string;
}
export interface ExerciseSection {
  kind: ExerciseKind;
  title: string;
  passage: string;
  questions: ExerciseQuestion[];
}
export interface ExerciseSet {
  sections: ExerciseSection[];
}

export interface LangMeta {
  code: Lang;
  native: string;      // tên hiển thị trên nút chọn ngôn ngữ
  level: string;
  logo: string;
  tabs: [string, string, string, string]; // ký hiệu cho 4 tab
  cardsTab: string;
  title: string;       // tiêu đề trang Học
  promo: string;       // ký hiệu cạnh chuỗi ngày
  streak: number;
  goalDone: number;
  goalTotal: number;
  lessonTitle: string;
  lessonProgress: number;
  deckTitle: string;
  cardHint: string;
  quizTitle: string;
  quizPrompt: string;
  quizSub: string;
}


export interface ReadingVocab {
  word: string;          // dạng từ điển, ví dụ "書く"
  reading: string;       // "かく"
  romaji?: string;       // "kaku"
  level?: JlptLevel;     // "N5"
  pos?: string;          // loại từ / Hán Việt, ví dụ "THƯ"
  meanings: string[];
  forms?: string[];      // dạng xuất hiện trong bài: ["書いた"]
}

export interface ReadingContent {
  paragraphs: { ja: string; vi?: string }[];
  vocab: ReadingVocab[];
}
export interface ListeningLine {
  speaker?: string;
  ja: string;
  vi?: string;
}

export interface ListeningQuestion {
  id: string;
  type: "task" | "point" | "utterance" | "response";
  situation?: string;
  lines: ListeningLine[];
  question?: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface ListeningContent {
  lines?: ListeningLine[];
  questions?: ListeningQuestion[];
}