import { getN5ReadingLesson, N5_READING_SUMMARIES } from "../data/jlpt/reading/n5";
import type { JlptLevel } from "../types";

export type Unit = { text: string; ruby?: string };
export type Chunk = { units: Unit[]; particle?: string }; // particle: trợ từ ở cuối cụm (nếu có)
export type GameSentence = {
  id: string;
  lessonNumber: number;
  chunks: Chunk[];
  plain: string;
  hint?: string; // bản dịch cả đoạn chứa câu này
};

export const PARTICLES = ["は", "が", "を", "に", "で", "と", "の", "も", "へ"];
const PARTICLE_SET = new Set(PARTICLES);
const NOUN_ENDINGS = ["これ", "それ", "あれ", "ここ", "そこ", "あそこ", "どこ", "だれ", "さん"];
const END_MARKS = new Set(["。", "！", "？"]);

// "{書|か}いた" -> [{text:"書",ruby:"か"},{text:"い"},{text:"た"}]
export function parseUnits(src: string): Unit[] {
  const units: Unit[] = [];
  const re = /\{([^|{}]+)\|([^{}]+)\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    for (const ch of src.slice(last, m.index)) units.push({ text: ch });
    units.push({ text: m[1], ruby: m[2] });
    last = m.index + m[0].length;
  }
  for (const ch of src.slice(last)) units.push({ text: ch });
  return units;
}

const isNounish = (u: Unit) => u.ruby !== undefined || /[\u4e00-\u9fff\u30a0-\u30ff]/.test(u.text);

function chunkSentence(units: Unit[]): Chunk[] {
  const chunks: Chunk[] = [];
  let cur: Unit[] = [];
  units.forEach((u, i) => {
    cur.push(u);
    const isLast = i === units.length - 1;
    const prev = units[i - 1];
    const before = units.slice(0, i).map((x) => x.text).join("");
    const isParticle =
      !isLast &&
      !u.ruby &&
      PARTICLE_SET.has(u.text) &&
      !!prev &&
      (isNounish(prev) || NOUN_ENDINGS.some((e) => before.endsWith(e)));
    if (isParticle) {
      chunks.push({ units: cur, particle: u.text });
      cur = [];
    } else if (!isLast && u.text === "、") {
      chunks.push({ units: cur });
      cur = [];
    }
  });
  if (cur.length) chunks.push({ units: cur });
  return chunks;
}

function splitSentences(units: Unit[]): Unit[][] {
  const out: Unit[][] = [];
  let cur: Unit[] = [];
  for (const u of units) {
    if (END_MARKS.has(u.text)) {
      if (cur.length) out.push(cur);
      cur = [];
    } else cur.push(u);
  }
  if (cur.length) out.push(cur);
  return out;
}

export function buildSentences(level: JlptLevel): GameSentence[] {
  if (level !== "N5") return []; // N4 chưa có bài đọc
  return N5_READING_SUMMARIES.flatMap((summary) => {
    const lesson = getN5ReadingLesson(summary.lessonNumber);
    if (!lesson?.reading) return [];
    return lesson.reading.paragraphs.flatMap((p, pi) =>
      splitSentences(parseUnits(p.ja)).map((units, si): GameSentence => ({
        id: `${level}-r${summary.lessonNumber}-${pi}-${si}`,
        lessonNumber: summary.lessonNumber,
        chunks: chunkSentence(units),
        plain: units.map((u) => u.text).join(""),
        hint: p.vi,
      })),
    );
  });
}

export const canReorder = (s: GameSentence) => s.chunks.length >= 3 && s.chunks.length <= 7;
export const canFill = (s: GameSentence) => s.chunks.some((c) => c.particle);

// Chọn `count` mục không trùng, mục hay sai có trọng số cao hơn
export function pickSession<T extends { id: string }>(items: T[], weak: Record<string, number>, count: number): T[] {
  const pool = [...items];
  const out: T[] = [];
  while (out.length < count && pool.length) {
    const weights = pool.map((i) => 1 + (weak[i.id] ?? 0) * 2);
    let r = Math.random() * weights.reduce((a, b) => a + b, 0);
    let idx = 0;
    while (idx < pool.length - 1 && (r -= weights[idx]) > 0) idx++;
    out.push(pool.splice(idx, 1)[0]);
  }
  return out;
}