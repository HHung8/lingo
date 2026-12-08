import { useEffect, useMemo, useRef, useState } from "react";
import { parseUnits } from "../game/sentenceData";
import { speakLines, speechSupported, type SpeechLine } from "../game/speech";
import type { JlptContentLesson } from "../types";
import ExerciseRunner from "./ExerciseRunner";
import UnitsView from "./UnitsView";
import VoicePicker from "./VoicePicker";

const SPEEDS = [0.75, 1, 1.25];
const plain = (s: string) => s.replace(/\{([^|{}]+)\|[^{}]+\}/g, "$1"); // bỏ ký hiệu furigana khi đọc

export default function ListeningViewer({ lesson }: { lesson: JlptContentLesson }) {
    const lines = lesson.listening?.lines ?? [];
    const audioUrl = lesson.audioUrl;
    const [speed, setSpeed] = useState(1);
    const [showScript, setShowScript] = useState(false);
    const [showVi, setShowVi] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [active, setActive] = useState<number | null>(null);
    const stopRef = useRef<(() => void) | null>(null);
    const audioRef = useRef<HTMLAudioElement>(null);

    const speechLines: SpeechLine[] = useMemo(() => {
        const speakers = new Map<string, number>();
        return lines.map((l) => {
            const key = l.speaker ?? "";
            if (!speakers.has(key)) speakers.set(key, speakers.size);
            return { text: plain(l.ja), speaker: speakers.get(key) ?? 0 };
        });
    }, [lines]);

    useEffect(() => {
        if (audioRef.current) audioRef.current.playbackRate = speed;
    }, [speed, audioUrl]);

    useEffect(() => () => stopRef.current?.(), []);

    const stop = () => {
        stopRef.current?.();
        stopRef.current = null;
        setPlaying(false);
        setActive(null);
    };

    const play = (from = 0, single = false) => {
        stop();
        const subset = single ? speechLines.slice(from, from + 1) : speechLines.slice(from);
        setPlaying(true);
        stopRef.current = speakLines(subset, {
            rate: 0.9 * speed,
            onLine: (i) => setActive(i === null ? null : from + i),
            onEnd: () => {
                setPlaying(false);
                setActive(null);
            },
        });
    };

    const pill = (on: boolean) =>
        `rounded-full border px-3 py-1 text-sm font-bold transition-colors ${on ? "border-[var(--acc)] bg-[var(--acc)] text-white" : "border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"
        }`;

    if (lines.length === 0 && !audioUrl) {
        return <p className="text-sm text-[var(--mut)]">Bài nghe này chưa có nội dung.</p>;
    }

    return (
        <div className="grid gap-5">
            <section className="grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
                {audioUrl ? (
                    <audio ref={audioRef} controls preload="metadata" src={audioUrl} className="w-full">
                        Trình duyệt của bạn không hỗ trợ phát audio.
                    </audio>
                ) : speechSupported() ? (
                    <div className="flex flex-wrap items-center gap-3">
                        {playing ? (
                            <button type="button" onClick={stop} className="rounded-xl bg-[var(--acc)] px-6 py-3 text-lg font-bold text-white">
                                ⏹ Dừng
                            </button>
                        ) : (
                            <button type="button" onClick={() => play(0)} className="rounded-xl bg-[var(--acc)] px-6 py-3 text-lg font-bold text-white">
                                ▶ Nghe cả bài
                            </button>
                        )}
                        {!audioUrl && <VoicePicker />}
                        <span className="text-xs text-[var(--mut)]">Giọng đọc tự động của trình duyệt</span>
                    </div>
                ) : (
                    <p className="text-sm text-[var(--mut)]">Trình duyệt này không hỗ trợ đọc giọng nói và bài chưa có file âm thanh.</p>
                )}

                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold">Tốc độ</span>
                    {SPEEDS.map((s) => (
                        <button key={s} type="button" aria-pressed={speed === s} onClick={() => setSpeed(s)} className={pill(speed === s)}>
                            {s}x
                        </button>
                    ))}
                </div>
            </section>

            <div className="flex flex-wrap gap-2">
                <button type="button" aria-pressed={showScript} onClick={() => setShowScript((v) => !v)} className={pill(showScript)}>
                    {showScript ? "Ẩn lời thoại" : "Hiện lời thoại"}
                </button>
                {showScript && (
                    <button type="button" aria-pressed={showVi} onClick={() => setShowVi((v) => !v)} className={pill(showVi)}>
                        Bản dịch
                    </button>
                )}
            </div>

            {showScript ? (
                <ul className="grid gap-3">
                    {lines.map((line, i) => (
                        <li
                            key={i}
                            className={`rounded-xl border p-3 transition-colors ${active === i ? "border-[var(--acc)] bg-[var(--bg)]" : "border-[var(--line)]"}`}
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    {line.speaker && <p className="text-xs font-bold text-[var(--acc)]">{line.speaker}</p>}
                                    <p className="text-lg leading-[2.4]">
                                        <UnitsView units={parseUnits(line.ja)} />
                                    </p>
                                    {showVi && line.vi && <p className="text-sm text-[var(--mut)]">{line.vi}</p>}
                                </div>
                                {!audioUrl && speechSupported() && (
                                    <button
                                        type="button"
                                        onClick={() => play(i, true)}
                                        aria-label={`Nghe câu ${i + 1}`}
                                        className="shrink-0 rounded-lg border border-[var(--line)] px-2 py-1 text-sm hover:border-[var(--acc)]"
                                    >
                                        🔊
                                    </button>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">
                    Hãy nghe trước, làm câu hỏi bên dưới, rồi mới bật lời thoại để đối chiếu.
                </p>
            )}

            {lesson.exerciseSet?.sections?.length ? (
                <div className="border-t border-[var(--line)] pt-5">
                    <ExerciseRunner exerciseSet={lesson.exerciseSet} />
                </div>
            ) : null}
        </div>
    );
}