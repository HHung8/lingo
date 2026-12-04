import type { VocabularyWord } from "../types";

export type GameWord = {
  id: string;
  word: string;      // chữ hiện ra (kanji hoặc kana)
  reading: string;   // cách đọc
  meaning: string;   // nghĩa tiếng Việt
  lessonNumber: number;
};

// CHỈ SỬA HÀM NÀY nếu tên trường trong VocabularyWord khác (word / reading / meaning)
// id dựa trên nội dung nên thêm hoặc chèn từ vào file từ vựng không làm lệch tiến độ "từ hay sai"
export function toGameWord(w: VocabularyWord, level: string): GameWord {
  return {
    id: `${level}-${w.lessonNumber}-${w.word}-${w.reading}`,
    word: w.word,
    reading: w.reading,
    meaning: w.meaning,
    lessonNumber: w.lessonNumber,
  };
}

export function toGameWords(list: VocabularyWord[], level: string): GameWord[] {
  const seen = new Set<string>();
  const out: GameWord[] = [];
  for (const item of list) {
    const w = toGameWord(item, level);
    if (seen.has(w.id)) continue;
    seen.add(w.id);
    out.push(w);
  }
  return out;
}

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pick<T>(items: T[], count: number): T[] {
  return shuffle(items).slice(0, count);
}

// ---------- Câu hỏi từ vựng ----------
export type Variant = "meaning" | "reading" | "reverse";
export type Option = { value: string; sub?: string };
export type Question = {
  word: GameWord;
  prompt: string;
  promptSub?: string;
  answer: string;
  options: Option[];
};

type Field = "meaning" | "reading" | "word";
const FIELD_OF: Record<Variant, Field> = { meaning: "meaning", reading: "reading", reverse: "word" };

// 1 đáp án đúng + tối đa 3 đáp án nhiễu, không trùng giá trị
export function makeOptions(pool: GameWord[], target: GameWord, field: Field, excludeSameReading = false): Option[] {
  const toOption = (w: GameWord): Option => ({
    value: w[field],
    sub: field === "word" && w.reading !== w.word ? w.reading : undefined,
  });
  const seen = new Set<string>([target[field]]);
  const distractors: Option[] = [];
  for (const w of shuffle(pool)) {
    if (seen.has(w[field])) continue;
    if (excludeSameReading && w.reading === target.reading) continue; // tránh từ đồng âm
    seen.add(w[field]);
    distractors.push(toOption(w));
    if (distractors.length === 3) break;
  }
  return shuffle([toOption(target), ...distractors]);
}

export function buildQuestion(variant: Variant, pool: GameWord[], word: GameWord): Question {
  const options = makeOptions(pool, word, FIELD_OF[variant]);
  if (variant === "meaning") {
    return { word, prompt: word.word, promptSub: word.reading !== word.word ? word.reading : undefined, answer: word.meaning, options };
  }
  if (variant === "reading") return { word, prompt: word.word, answer: word.reading, options };
  return { word, prompt: word.meaning, answer: word.word, options };
}

// Từ hay sai có trọng số cao hơn, không lặp lại từ vừa hỏi
export function pickWeighted(words: GameWord[], weak: Record<string, number>, lastId: string | null): GameWord {
  const candidates = words.length > 1 ? words.filter((w) => w.id !== lastId) : words;
  const weights = candidates.map((w) => 1 + (weak[w.id] ?? 0) * 2);
  let r = Math.random() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < candidates.length; i++) {
    r -= weights[i];
    if (r <= 0) return candidates[i];
  }
  return candidates[candidates.length - 1];
}