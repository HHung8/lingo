export type GameMode = "match" | "race" | "reorder" | "fill" | "listen" | "review";
export const ALL_MODES: GameMode[] = ["match", "race", "reorder", "fill", "listen"];

export type Daily = {
    day: string;
    sessions: number;
    correct: number;
    xp: number;
    perfect: number;
    modes: GameMode[];
    claimed: string[];
};

export type Stats = {
    sessions: number;
    correct: number;
    perfect: number;
    bestCombo: number;
    cleared: number; // số từ/câu hay sai đã "trị" xong
    modes: GameMode[];
};

export const levelOf = (xp: number) => Math.floor(xp / 100) + 1;

// ---------- Nhiệm vụ hằng ngày ----------
export type Quest = {
    id: string;
    title: string;
    target: number;
    reward: number; // XP thưởng
    progress: (d: Daily) => number;
};

const QUEST_POOL: Quest[] = [
    { id: "sessions3", title: "Chơi 3 lượt", target: 3, reward: 15, progress: (d) => d.sessions },
    { id: "correct20", title: "Trả lời đúng 20 câu", target: 20, reward: 20, progress: (d) => d.correct },
    { id: "modes2", title: "Thử 2 trò khác nhau", target: 2, reward: 15, progress: (d) => d.modes.length },
    { id: "perfect1", title: "Một lượt hoàn hảo (không sai câu nào)", target: 1, reward: 20, progress: (d) => d.perfect },
    { id: "xp50", title: "Kiếm 50 XP", target: 50, reward: 20, progress: (d) => d.xp },
];

// 3 nhiệm vụ mỗi ngày, xoay vòng theo ngày (mọi người cùng ngày có cùng nhiệm vụ)
export function questsForDay(day: string): Quest[] {
    const n = Math.floor(new Date(day).getTime() / 86400000);
    return [0, 1, 2].map((i) => QUEST_POOL[(n + i) % QUEST_POOL.length]);
}

// ---------- Huy hiệu ----------
export type Snapshot = { xp: number; level: number; streak: number; stats: Stats };
export type Badge = { id: string; icon: string; title: string; desc: string; earned: (s: Snapshot) => boolean };

export const BADGES: Badge[] = [
    { id: "first", icon: "🌱", title: "Khởi đầu", desc: "Hoàn thành lượt chơi đầu tiên", earned: (s) => s.stats.sessions >= 1 },
    { id: "streak3", icon: "🔥", title: "Chuỗi 3 ngày", desc: "Học 3 ngày liên tiếp", earned: (s) => s.streak >= 3 },
    { id: "streak7", icon: "🔥", title: "Chuỗi 7 ngày", desc: "Học 7 ngày liên tiếp", earned: (s) => s.streak >= 7 },
    { id: "streak30", icon: "🏆", title: "Chuỗi 30 ngày", desc: "Học 30 ngày liên tiếp", earned: (s) => s.streak >= 30 },
    { id: "perfect", icon: "🎯", title: "Hoàn hảo", desc: "Một lượt không sai câu nào", earned: (s) => s.stats.perfect >= 1 },
    { id: "perfect5", icon: "✨", title: "Năm lần hoàn hảo", desc: "5 lượt không sai câu nào", earned: (s) => s.stats.perfect >= 5 },
    { id: "correct100", icon: "💯", title: "100 câu đúng", desc: "Tổng cộng 100 câu trả lời đúng", earned: (s) => s.stats.correct >= 100 },
    { id: "combo10", icon: "⚡", title: "Chuỗi 10", desc: "Đúng liên tiếp 10 câu ở Đua 60 giây", earned: (s) => s.stats.bestCombo >= 10 },
    { id: "allmodes", icon: "🧭", title: "Thử mọi trò", desc: "Chơi đủ cả 5 trò", earned: (s) => ALL_MODES.every((m) => s.stats.modes.includes(m)) },
    { id: "cleared10", icon: "🧠", title: "Chinh phục từ khó", desc: "Trị xong 10 từ/câu hay sai", earned: (s) => s.stats.cleared >= 10 },
    { id: "level5", icon: "⭐", title: "Cấp 5", desc: "Đạt cấp 5", earned: (s) => s.level >= 5 },
];