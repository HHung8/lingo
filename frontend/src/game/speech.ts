export const speechSupported = () =>
  typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";

const VOICE_KEY = "jlpt-voice";
const isJa = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-").toLowerCase().startsWith("ja");
const quality = (v: SpeechSynthesisVoice) =>
  (/natural|online/i.test(v.name) ? 2 : 0) + (/google|siri|premium|enhanced/i.test(v.name) ? 1 : 0);

// Giọng tiếng Nhật có trên máy, giọng tốt xếp trước
export function japaneseVoices(): SpeechSynthesisVoice[] {
  if (!speechSupported()) return [];
  return window.speechSynthesis.getVoices().filter(isJa).sort((a, b) => quality(b) - quality(a));
}

export function getPreferredVoice(): string {
  try {
    return localStorage.getItem(VOICE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function setPreferredVoice(name: string) {
  try {
    if (name) localStorage.setItem(VOICE_KEY, name);
    else localStorage.removeItem(VOICE_KEY);
  } catch {
    /* bỏ qua */
  }
}

// Đã chọn giọng thì dùng giọng đó cho mọi người nói (khác nhau ở cao độ); chưa chọn thì xoay vòng các giọng có sẵn
function voiceFor(speaker: number): SpeechSynthesisVoice | undefined {
  const all = japaneseVoices();
  if (!all.length) return undefined;
  const preferred = all.find((v) => v.name === getPreferredVoice());
  return preferred ?? all[speaker % all.length];
}

export function speak(text: string, rate = 0.9) {
  if (!speechSupported()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = rate;
  const voice = voiceFor(0);
  if (voice) utterance.voice = voice;
  synth.speak(utterance);
}

export function stopSpeaking() {
  if (speechSupported()) window.speechSynthesis.cancel();
}

export type SpeechLine = { text: string; speaker: number };

// Đọc lần lượt từng câu. Trả về hàm để dừng.
export function speakLines(
  lines: SpeechLine[],
  opts: { rate: number; onLine: (index: number | null) => void; onEnd: () => void },
): () => void {
  if (!speechSupported()) {
    opts.onEnd();
    return () => { };
  }
  const synth = window.speechSynthesis;
  synth.cancel();
  let cancelled = false;
  let timer: number | undefined;

  const playAt = (i: number) => {
    if (cancelled) return;
    if (i >= lines.length) {
      opts.onLine(null);
      opts.onEnd();
      return;
    }
    const line = lines[i];
    const utterance = new SpeechSynthesisUtterance(line.text);
    utterance.lang = "ja-JP";
    utterance.rate = opts.rate;
    utterance.pitch = line.speaker % 2 === 0 ? 1 : 1.35; // người nói khác nhau thì cao độ khác nhau
    const voice = voiceFor(line.speaker);
    if (voice) utterance.voice = voice;
    utterance.onstart = () => opts.onLine(i);
    utterance.onend = () => {
      timer = window.setTimeout(() => playAt(i + 1), 350);
    };
    utterance.onerror = () => {
      if (cancelled) return;
      opts.onLine(null);
      opts.onEnd();
    };
    synth.speak(utterance);
  };

  playAt(0);
  return () => {
    cancelled = true;
    window.clearTimeout(timer);
    synth.cancel();
    opts.onLine(null);
  };
}