export type TranslateDirection = "auto" | "ja-vi" | "vi-ja";

export interface TranslateResult {
  translation: string;
  reading: string;
  direction: "ja-vi" | "vi-ja" | "";
}

const AUTH_SESSION_KEY = "lingo.auth.session.v1";
const BASE = (
  import.meta.env.VITE_API_URL?.trim() || (import.meta.env.DEV ? "http://localhost:8080" : "")
).replace(/\/+$/, "");

export const MAX_TRANSLATE_LENGTH = 500;

function readToken(): string {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_KEY);
    const token = raw ? (JSON.parse(raw) as { token?: string }).token : undefined;
    if (token) return token;
  } catch {
    // rơi xuống thông báo đăng nhập bên dưới
  }
  throw new Error("Vui lòng đăng nhập để dùng tính năng dịch.");
}

export async function translateText(text: string, direction: TranslateDirection): Promise<TranslateResult> {
  if (!BASE) throw new Error("API chưa được cấu hình. Hãy đặt VITE_API_URL rồi deploy lại frontend.");
  const token = readToken();

  let response: Response;
  try {
    response = await fetch(`${BASE}/api/translate`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ text, direction }),
    });
  } catch {
    throw new Error(`Không thể kết nối máy chủ API tại ${BASE}.`);
  }

  const data = await response.json().catch(() => null) as
    (Partial<TranslateResult> & { error?: string; message?: string }) | null;
  if (!response.ok) {
    throw new Error(data?.error || data?.message || (
      response.status === 401 ? "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại."
        : response.status === 429 ? "Bạn dịch hơi nhanh, hãy thử lại sau ít giây."
          : "Không dịch được lúc này. Hãy thử lại."
    ));
  }
  if (!data?.translation) throw new Error("Máy chủ trả về dữ liệu không hợp lệ.");
  return { translation: data.translation, reading: data.reading ?? "", direction: data.direction ?? "" };
}
