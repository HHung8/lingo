// import { BADGES, type Quest } from "../../game/achievements";
// import type { SessionOutcome } from "../../game/useProgress";

import { type Quest, BADGES } from "../game/achievements";
import type { SessionOutcome } from "../game/useProgress";

export function QuestPanel({ quests }: { quests: { quest: Quest; value: number; done: boolean }[] }) {
  return (
    <section className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
      <b className="text-base">Nhiệm vụ hôm nay</b>
      <ul className="mt-3 grid gap-3">
        {quests.map(({ quest, value, done }) => (
          <li key={quest.id}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className={done ? "font-bold text-green-700" : "font-bold"}>
                {done ? "✅ " : ""}
                {quest.title}
              </span>
              <span className="shrink-0 text-[var(--mut)]">
                {value}/{quest.target} · +{quest.reward} XP
              </span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-[var(--line)]">
              <div
                className={`h-full ${done ? "bg-green-600" : "bg-[var(--acc)]"}`}
                style={{ width: `${(value / quest.target) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BadgeShelf({ earned }: { earned: Record<string, string> }) {
  const count = BADGES.filter((b) => earned[b.id]).length;
  return (
    <details className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
      <summary className="cursor-pointer font-bold">
        Huy hiệu ({count}/{BADGES.length})
      </summary>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {BADGES.map((b) => {
          const got = Boolean(earned[b.id]);
          return (
            <li
              key={b.id}
              className={`flex items-center gap-3 rounded-xl border border-[var(--line)] p-3 ${got ? "" : "opacity-50 grayscale"}`}
            >
              <span className="text-2xl" aria-hidden="true">
                {b.icon}
              </span>
              <div>
                <p className="text-sm font-bold">{b.title}</p>
                <p className="text-xs text-[var(--mut)]">{b.desc}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

export function SessionSummary({ outcome, summary }: { outcome: SessionOutcome; summary: string }) {
  return (
    <div className="grid gap-3">
      <p className="text-3xl font-bold">+{outcome.xp} XP</p>
      <p className="text-[var(--mut)]">{summary}</p>
      {outcome.levelUp && <p className="font-bold text-[var(--acc)]">⭐ Lên cấp {outcome.level}!</p>}
      {outcome.completedQuests.length > 0 && (
        <div className="rounded-xl bg-green-50 p-3 text-left text-sm text-green-800">
          <p className="font-bold">Hoàn thành nhiệm vụ · +{outcome.bonus} XP</p>
          <ul className="mt-1">
            {outcome.completedQuests.map((q) => (
              <li key={q.id}>
                ✅ {q.title} (+{q.reward} XP)
              </li>
            ))}
          </ul>
        </div>
      )}
      {outcome.newBadges.length > 0 && (
        <div className="rounded-xl bg-[var(--bg)] p-3 text-left text-sm">
          <p className="font-bold">Huy hiệu mới</p>
          <ul className="mt-1">
            {outcome.newBadges.map((b) => (
              <li key={b.id}>
                {b.icon} {b.title}: {b.desc}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}