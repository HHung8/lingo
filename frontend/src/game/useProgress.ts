import { useCallback, useRef, useState } from "react";
import {
  BADGES,
  levelOf,
  questsForDay,
  type Badge,
  type Daily,
  type GameMode,
  type Quest,
  type Stats,
} from "./achievements";
import { applyReview, type SrsItem } from "./srs";

const KEY = "jlpt-game-progress-v1"; // giữ nguyên khóa để không mất tiến độ cũ

type Stored = {
  xp: number;
  streak: number;
  lastDay: string;
  weak: Record<string, number>;
  daily: Daily;
  stats: Stats;
  badges: Record<string, string>; // id huy hiệu -> ngày đạt
  srs: Record<string, SrsItem>;   // lịch ôn tập ngắt quãng
  updatedAt: number;              // dùng cho đồng bộ sau này
};

export type SessionInput = {
  mode: GameMode;
  xp: number;
  correct: number;
  total: number;
  perfect: boolean;
  bestCombo?: number;
};

export type SessionOutcome = {
  xp: number;
  bonus: number;
  level: number;
  levelUp: boolean;
  completedQuests: Quest[];
  newBadges: Badge[];
};

const today = () => new Date().toLocaleDateString("sv-SE"); // YYYY-MM-DD theo giờ máy
const dayDiff = (from: string, to: string) =>
  Math.round((new Date(to).getTime() - new Date(from).getTime()) / 86400000);
const emptyDaily = (day: string): Daily => ({ day, sessions: 0, correct: 0, xp: 0, perfect: 0, modes: [], claimed: [] });
const EMPTY_STATS: Stats = { sessions: 0, correct: 0, perfect: 0, bestCombo: 0, cleared: 0, modes: [] };

function load(): Stored {
  const base: Stored = {
    xp: 0, streak: 0, lastDay: "", weak: {}, daily: emptyDaily(""),
    stats: EMPTY_STATS, badges: {}, srs: {}, updatedAt: 0,
  };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return base;
    const p = JSON.parse(raw) as Partial<Stored>;
    return {
      xp: p.xp ?? 0,
      streak: p.streak ?? 0,
      lastDay: p.lastDay ?? "",
      weak: p.weak ?? {},
      daily: { ...base.daily, ...p.daily },
      stats: { ...EMPTY_STATS, ...p.stats },
      badges: p.badges ?? {},
      srs: p.srs ?? {},
      updatedAt: p.updatedAt ?? 0,
    };
  } catch {
    return {
      xp: 0, streak: 0, lastDay: "", weak: {}, daily: emptyDaily(""),
      stats: EMPTY_STATS, badges: {}, srs: {}, updatedAt: 0,
    };
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<Stored>(load);
  const ref = useRef(progress); // luôn là bản mới nhất, để nhiều lệnh gọi liên tiếp không ghi đè nhau

  const commit = useCallback((next: Stored) => {
    const stamped = { ...next, updatedAt: Date.now() };
    ref.current = stamped;
    setProgress(stamped);
    try {
      localStorage.setItem(KEY, JSON.stringify(stamped));
    } catch {
      /* bỏ qua */
    }
  }, []);

  const markWrong = useCallback(
    (id: string) => {
      const p = ref.current;
      commit({
        ...p,
        weak: { ...p.weak, [id]: Math.min(5, (p.weak[id] ?? 0) + 1) },
        srs: applyReview(p.srs, id, false, today()),
      });
    },
    [commit],
  );

  const markRight = useCallback(
    (id: string) => {
      const p = ref.current;
      const srs = applyReview(p.srs, id, true, today());
      const prev = p.weak[id] ?? 0;
      let weak = p.weak;
      let stats = p.stats;
      if (prev) {
        const n = prev - 1;
        weak = { ...p.weak };
        if (n > 0) weak[id] = n;
        else {
          delete weak[id];
          stats = { ...p.stats, cleared: p.stats.cleared + 1 };
        }
      }
      if (srs === p.srs && weak === p.weak) return;
      commit({ ...p, weak, stats, srs });
    },
    [commit],
  );

  const completeSession = useCallback(
    (r: SessionInput): SessionOutcome => {
      const p = ref.current;
      const t = today();

      const d0 = p.daily.day === t ? p.daily : emptyDaily(t);
      const daily: Daily = {
        ...d0,
        sessions: d0.sessions + 1,
        correct: d0.correct + r.correct,
        xp: d0.xp + r.xp,
        perfect: d0.perfect + (r.perfect ? 1 : 0),
        modes: d0.modes.includes(r.mode) ? d0.modes : [...d0.modes, r.mode],
      };

      const completedQuests = questsForDay(t).filter((q) => !daily.claimed.includes(q.id) && q.progress(daily) >= q.target);
      daily.claimed = [...daily.claimed, ...completedQuests.map((q) => q.id)];
      const bonus = completedQuests.reduce((sum, q) => sum + q.reward, 0);

      const streak = p.lastDay === t ? p.streak : p.lastDay && dayDiff(p.lastDay, t) === 1 ? p.streak + 1 : 1;
      const xp = p.xp + r.xp + bonus;
      const stats: Stats = {
        sessions: p.stats.sessions + 1,
        correct: p.stats.correct + r.correct,
        perfect: p.stats.perfect + (r.perfect ? 1 : 0),
        bestCombo: Math.max(p.stats.bestCombo, r.bestCombo ?? 0),
        cleared: p.stats.cleared,
        modes: p.stats.modes.includes(r.mode) ? p.stats.modes : [...p.stats.modes, r.mode],
      };

      const level = levelOf(xp);
      const newBadges = BADGES.filter((b) => !p.badges[b.id] && b.earned({ xp, level, streak, stats }));
      const badges = { ...p.badges, ...Object.fromEntries(newBadges.map((b) => [b.id, t])) };

      commit({ ...p, xp, streak, lastDay: t, daily, stats, badges });
      return { xp: r.xp, bonus, level, levelUp: level > levelOf(p.xp), completedQuests, newBadges };
    },
    [commit],
  );

  const t = today();
  const daily = progress.daily.day === t ? progress.daily : emptyDaily(t);
  const quests = questsForDay(t).map((quest) => ({
    quest,
    value: Math.min(quest.target, quest.progress(daily)),
    done: daily.claimed.includes(quest.id),
  }));
  const streakActive = progress.lastDay && dayDiff(progress.lastDay, t) <= 1 ? progress.streak : 0;

  return {
    xp: progress.xp,
    level: levelOf(progress.xp),
    levelXp: progress.xp % 100,
    streak: streakActive,
    weak: progress.weak,
    srs: progress.srs,
    quests,
    badges: progress.badges,
    completeSession,
    markWrong,
    markRight,
  };
}