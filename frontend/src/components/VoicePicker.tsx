import { useEffect, useState } from "react";
import { getPreferredVoice, japaneseVoices, setPreferredVoice, speak, speechSupported } from "../game/speech";

export default function VoicePicker() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [value, setValue] = useState(getPreferredVoice());

  useEffect(() => {
    if (!speechSupported()) return;
    const load = () => setVoices(japaneseVoices());
    load(); // Chrome nạp danh sách giọng bất đồng bộ nên cần nghe thêm sự kiện này
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, []);

  if (!speechSupported()) return null;
  if (voices.length === 0) {
    return <p className="text-xs text-[var(--mut)]">Máy này chưa có giọng đọc tiếng Nhật nên chưa phát được âm thanh.</p>;
  }

  return (
    <label className="grid gap-1 text-sm">
      <span className="font-bold">Giọng đọc</span>
      <select
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setPreferredVoice(e.target.value);
          speak("こんにちは。わたしは にほんごを べんきょうしています。");
        }}
        className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-2"
      >
        <option value="">Tự động</option>
        {voices.map((v) => (
          <option key={v.name} value={v.name}>
            {v.name}
          </option>
        ))}
      </select>
    </label>
  );
}