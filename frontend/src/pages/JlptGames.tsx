import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Head from "../components/Head";
import { getVocabularyWords } from "../data/jlpt/vocabulary";
import type { GameMode } from "../game/achievements";
import { toGameWords, type Variant } from "../game/gameData";
import { buildSentences, canFill, canReorder } from "../game/sentenceData";
import { speechSupported } from "../game/speech";
import { useProgress, type SessionInput, type SessionOutcome } from "../game/useProgress";
import type { JlptLevel } from "../types";
import { useLang } from "../useLang";
import { BadgeShelf, QuestPanel, SessionSummary } from "../components/ProgressPanels";
import MatchGame from "../components/MatchGame";
import RaceGame from "../components/RaceGame";
import ListenGame from "../components/ListenGame";
import ReorderGame from "../components/ReorderGame";
import FillGame from "../components/FillGame";
import ReviewGame from "../components/ReviewGame";
import { MASTERED_BOX } from "../game/srs";

const JLPT_LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];

type Run = { mode: GameMode; weak: boolean; variant: Variant };

export default function JlptGames() {
    const { level: levelParam } = useParams();
    const meta = useLang();
    const progress = useProgress();
    const level = JLPT_LEVELS.find((item) => item === levelParam) ?? null;
    const [run, setRun] = useState<Run | null>(null);
    const [runId, setRunId] = useState(0);
    const [lesson, setLesson] = useState<number | "all">("all");
    const [result, setResult] = useState<{ outcome: SessionOutcome; summary: string } | null>(null);

    const allWords = useMemo(() => (level ? toGameWords(getVocabularyWords(level), level) : []), [level]);
    const lessonNumbers = useMemo(
        () => [...new Set(allWords.map((w) => w.lessonNumber))].sort((a, b) => a - b),
        [allWords],
    );
    const words = useMemo(
        () => (lesson === "all" ? allWords : allWords.filter((w) => w.lessonNumber === lesson)),
        [allWords, lesson],
    );
    const kanjiWords = useMemo(() => words.filter((w) => w.reading !== w.word), [words]); // từ có kanji, dùng cho "chọn cách đọc"
    const weakWords = useMemo(() => allWords.filter((w) => progress.weak[w.id]), [allWords, progress.weak]);
    const todayStr = new Date().toLocaleDateString("sv-SE");
    const tracked = useMemo(() => allWords.filter((w) => progress.srs[w.id]), [allWords, progress.srs]);
    const dueWords = useMemo(
        () =>
            tracked
                .filter((w) => progress.srs[w.id].due <= todayStr)
                .sort((a, b) => progress.srs[a.id].due.localeCompare(progress.srs[b.id].due)),
        [tracked, progress.srs, todayStr],
    );
    const masteredCount = tracked.filter((w) => progress.srs[w.id].box >= MASTERED_BOX).length;
    const sentences = useMemo(() => (level ? buildSentences(level) : []), [level]);
    const reorderSentences = useMemo(() => sentences.filter(canReorder), [sentences]);
    const fillSentences = useMemo(() => sentences.filter(canFill), [sentences]);

    if (meta.code !== "ja") return <Navigate to={`/${meta.code}/path`} replace />;
    if (!level) return <Navigate to="/ja/path" replace />;

    const start = (next: Run) => {
        setRun(next);
        setResult(null);
        setRunId((n) => n + 1);
    };

    const finish = (input: SessionInput, summary: string) => {
        setResult({ outcome: progress.completeSession(input), summary });
    };

    const noSentences = "Chưa đủ dữ liệu bài đọc cho trò này.";
    const cards: { key: string; run: Run; title: string; desc: string; ok: boolean; note?: string }[] = [
        { key: "match", run: { mode: "match", weak: false, variant: "meaning" }, title: "Ghép cặp", desc: "Nối từ với nghĩa đúng, không giới hạn thời gian.", ok: words.length >= 2 },
        { key: "race", run: { mode: "race", weak: false, variant: "meaning" }, title: "Đua 60 giây", desc: "Chọn nghĩa đúng càng nhiều càng tốt, giữ chuỗi để được thưởng.", ok: allWords.length >= 4 && words.length >= 1 },
        { key: "reading", run: { mode: "race", weak: false, variant: "reading" }, title: "Đua: chọn cách đọc", desc: "Nhìn kanji, chọn cách đọc hiragana đúng.", ok: allWords.length >= 4 && kanjiWords.length >= 4, note: "Cần ít nhất 4 từ có kanji trong phạm vi đang chọn." },
        { key: "reverse", run: { mode: "race", weak: false, variant: "reverse" }, title: "Đua: nghĩa → từ", desc: "Đọc nghĩa tiếng Việt, chọn từ tiếng Nhật đúng.", ok: allWords.length >= 4 && words.length >= 1 },
        { key: "listen", run: { mode: "listen", weak: false, variant: "meaning" }, title: "Nghe và chọn", desc: "Nghe phát âm, chọn từ đúng. Sau mỗi câu hiện nghĩa.", ok: speechSupported() && allWords.length >= 4 && words.length >= 4, note: speechSupported() ? "Cần ít nhất 4 từ trong phạm vi đang chọn." : "Trình duyệt này không hỗ trợ đọc giọng nói." },
        { key: "reorder", run: { mode: "reorder", weak: false, variant: "meaning" }, title: "Sắp xếp câu", desc: "Xếp các cụm từ thành câu hoàn chỉnh lấy từ bài đọc.", ok: reorderSentences.length >= 3, note: noSentences },
        { key: "fill", run: { mode: "fill", weak: false, variant: "meaning" }, title: "Điền trợ từ", desc: "Chọn は, が, を, に, で... đúng cho chỗ trống trong câu.", ok: fillSentences.length >= 3, note: noSentences },
        { key: "weak", run: { mode: "race", weak: true, variant: "meaning" }, title: "Ôn từ khó", desc: `Đua 60 giây chỉ với các từ bạn hay sai (hiện có ${weakWords.length}).`, ok: weakWords.length >= 4, note: `Cần ít nhất 4 từ hay sai (hiện có ${weakWords.length}). Chơi thêm các trò khác để tích lũy.` },
    ];

    return (
        <>
            <Link to={`/ja/path/jlpt/${level}`} className="mb-4 inline-block font-bold text-[var(--acc)]">
                ← Lộ trình JLPT {level}
            </Link>
            <Head title={`Trò chơi ${level}`} sub="Chơi ngắn mỗi ngày để nhớ từ lâu hơn." />

            <div className="mb-5 grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                    <div className="flex items-baseline justify-between text-sm font-bold">
                        <span>Cấp {progress.level}</span>
                        <span className="text-[var(--mut)]">{progress.levelXp}/100 XP</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-[var(--line)]">
                        <div className="h-full bg-[var(--acc)]" style={{ width: `${progress.levelXp}%` }} />
                    </div>
                </div>
                <p className="font-bold">🔥 {progress.streak} ngày liên tiếp</p>
            </div>

            {allWords.length < 4 ? (
                <p className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">
                    {level} chưa có đủ từ vựng để chơi (cần ít nhất 4 từ).
                </p>
            ) : result ? (
                <div className="grid gap-5 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 text-center">
                    <SessionSummary outcome={result.outcome} summary={result.summary} />
                    <div className="flex justify-center gap-3">
                        {run && (
                            <button type="button" onClick={() => start(run)} className="rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white">
                                Chơi lại
                            </button>
                        )}
                        <button type="button" onClick={() => { setRun(null); setResult(null); }} className="rounded-xl border border-[var(--line)] px-5 py-2 font-bold">
                            Chọn trò khác
                        </button>
                    </div>
                </div>
            ) : run?.mode === "match" ? (
                <MatchGame
                    key={runId}
                    words={words}
                    onRight={progress.markRight}
                    onWrong={progress.markWrong}
                    onFinish={(r) =>
                        finish(
                            { mode: "match", xp: r.xp, correct: r.correct, total: r.correct + r.mistakes, perfect: r.mistakes === 0 },
                            `Ghép đúng ${r.correct} cặp, sai ${r.mistakes} lần.`,
                        )
                    }
                />
            ) : run?.mode === "race" ? (
                <RaceGame
                    key={runId}
                    variant={run.variant}
                    words={run.weak ? weakWords : run.variant === "reading" ? kanjiWords : words}
                    pool={allWords}
                    weak={progress.weak}
                    onRight={progress.markRight}
                    onWrong={progress.markWrong}
                    onFinish={(r) =>
                        finish(
                            { mode: "race", xp: r.xp, correct: r.correct, total: r.total, perfect: r.total >= 5 && r.correct === r.total, bestCombo: r.bestCombo },
                            `Đúng ${r.correct}/${r.total} câu, chuỗi dài nhất ${r.bestCombo}.`,
                        )
                    }
                />
            ) : run?.mode === "listen" ? (
                <ListenGame
                    key={runId}
                    words={words}
                    pool={allWords}
                    weak={progress.weak}
                    onRight={progress.markRight}
                    onWrong={progress.markWrong}
                    onFinish={(r) =>
                        finish({ mode: "listen", xp: r.xp, correct: r.correct, total: r.total, perfect: r.correct === r.total }, `Nghe đúng ${r.correct}/${r.total} câu.`)
                    }
                />
            ) : run?.mode === "review" ? (
                <ReviewGame
                    key={runId}
                    words={dueWords}
                    pool={allWords}
                    onRight={progress.markRight}
                    onWrong={progress.markWrong}
                    onFinish={(r) =>
                        finish(
                            { mode: "review", xp: r.xp, correct: r.correct, total: r.total, perfect: r.total >= 3 && r.correct === r.total },
                            `Ôn đúng ${r.correct}/${r.total} từ.`,
                        )
                    }
                />) :

                run?.mode === "reorder" ? (
                    <ReorderGame
                        key={runId}
                        sentences={reorderSentences}
                        weak={progress.weak}
                        onRight={progress.markRight}
                        onWrong={progress.markWrong}
                        onFinish={(r) =>
                            finish({ mode: "reorder", xp: r.xp, correct: r.correct, total: r.total, perfect: r.correct === r.total }, `Xếp đúng ${r.correct}/${r.total} câu.`)
                        }
                    />
                ) : run?.mode === "fill" ? (
                    <FillGame
                        key={runId}
                        sentences={fillSentences}
                        weak={progress.weak}
                        onRight={progress.markRight}
                        onWrong={progress.markWrong}
                        onFinish={(r) =>
                            finish({ mode: "fill", xp: r.xp, correct: r.correct, total: r.total, perfect: r.correct === r.total }, `Điền đúng ${r.correct}/${r.total} câu.`)
                        }
                    />
                ) : (
                    <div className="grid gap-5">
                        <QuestPanel quests={progress.quests} />
                        <section className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
                            <b className="text-base">Ôn tập hôm nay</b>
                            <p className="mt-1 text-sm text-[var(--mut)]">
                                {dueWords.length > 0
                                    ? `Có ${dueWords.length} từ đến hạn ôn.`
                                    : tracked.length > 0
                                        ? "Hôm nay không còn từ nào cần ôn, quay lại vào ngày mai nhé."
                                        : "Chơi vài lượt để game bắt đầu theo dõi từ của bạn."}{" "}
                                Đang theo dõi {tracked.length} từ · đã thuộc {masteredCount}.
                            </p>
                            {dueWords.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() => start({ mode: "review", weak: false, variant: "meaning" })}
                                    className="mt-3 rounded-xl bg-[var(--acc)] px-5 py-2 font-bold text-white"
                                >
                                    Bắt đầu ôn ({Math.min(dueWords.length, 10)} từ)
                                </button>
                            )}
                        </section>
                        <div className="grid gap-1">
                            <span className="text-sm font-bold">Phạm vi từ vựng</span>
                            <div role="group" aria-label="Phạm vi từ vựng" className="flex gap-2 overflow-x-auto pb-2">
                                {(["all", ...lessonNumbers] as const).map((n) => {
                                    const active = lesson === n;
                                    return (
                                        <button
                                            key={n}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => setLesson(n)}
                                            className={`shrink-0 rounded-full border px-3 py-1 text-sm font-bold transition-colors ${active
                                                ? "border-[var(--acc)] bg-[var(--acc)] text-white"
                                                : "border-[var(--line)] bg-[var(--card)] hover:border-[var(--acc)]"
                                                }`}
                                        >
                                            {n === "all" ? "Tất cả" : `Bài ${n}`}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            {cards.map((c) => (
                                <button
                                    key={c.key}
                                    type="button"
                                    disabled={!c.ok}
                                    onClick={() => start(c.run)}
                                    className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-left transition-colors hover:border-[var(--acc)] disabled:opacity-50 disabled:hover:border-[var(--line)]"
                                >
                                    <b className="text-base">{c.title}</b>
                                    <p className="mt-1 text-sm text-[var(--mut)]">{c.ok ? c.desc : c.note}</p>
                                </button>
                            ))}
                        </div>

                        <BadgeShelf earned={progress.badges} />
                    </div>
                )}
        </>
    );
}