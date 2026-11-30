import { CONTENT } from "../data/content";
import type {
  Card,
  JlptContentCategory,
  JlptContentLesson,
  JlptContentSummary,
  JlptLevel,
  Lang,
  Lesson,
  Question,
  Unit,
  VocabularyWord,
} from "../types";

// Local development uses the local backend by default; standard content requests fall back to sample data if unavailable.
const BASE = import.meta.env.VITE_API_URL?.trim() || (import.meta.env.DEV ? "http://localhost:8080" : undefined);

async function get<T>(path: string, fallback: T): Promise<T> {
  if (!BASE) return fallback;
  try {
    const res = await fetch(BASE + path);
    if (!res.ok) throw new Error(String(res.status));
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

async function getRequired<T>(path: string): Promise<T> {
  if (!BASE) throw new Error("API chưa được cấu hình. Hãy đặt VITE_API_URL rồi deploy lại frontend.");
  let response: Response;
  try {
    response = await fetch(BASE + path);
  } catch {
    throw new Error(`Không thể kết nối máy chủ API tại ${BASE}.`);
  }
  if (!response.ok) throw new Error(`Không tải được dữ liệu từ API (HTTP ${response.status}).`);
  try {
    return await response.json() as T;
  } catch {
    throw new Error("Máy chủ trả về dữ liệu không hợp lệ.");
  }
}

export const api = {
  getUnits: (l: Lang) => get<Unit[]>(`/api/${l}/units`, CONTENT[l].units),
  getLessons: (l: Lang) => get<Lesson[]>(`/api/${l}/lessons`, CONTENT[l].lessons),
  getVocabulary: (l: Lang, level: JlptLevel, lesson?: number) =>
    getRequired<VocabularyWord[]>(
      `/api/${l}/vocabulary?level=${encodeURIComponent(level)}${lesson === undefined ? "" : `&lesson=${lesson}`}`,
    ),
  getJlptContentLessons: (l: Lang, category: JlptContentCategory) =>
    getRequired<JlptContentSummary[]>(
      `/api/${l}/jlpt/lessons?level=N5&category=${encodeURIComponent(category)}`,
    ),
  getJlptContentLesson: (l: Lang, id: string) =>
    getRequired<JlptContentLesson>(`/api/${l}/jlpt/lessons/${id}`),
  getDeck: (l: Lang, level?: JlptLevel) => get<Card[]>(
    `/api/${l}/cards${level ? `?level=${level}` : ""}`,
    l === "ja" && level && level !== "N5" ? [] : CONTENT[l].deck,
  ),
  getQuiz: (l: Lang) => get<Question[]>(`/api/${l}/quiz?unit=3`, CONTENT[l].quiz),
};
