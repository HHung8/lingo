import { useState } from "react";

interface KanjiStrokeAnimationProps {
  kanji: string;
  paths: string[];
}

const STROKE_COLORS = [
  "#be123c",
  "#b45309",
  "#a16207",
  "#15803d",
  "#0f766e",
  "#0369a1",
  "#1d4ed8",
  "#6d28d9",
  "#a21caf",
  "#475569",
];

function getStrokeStart(path: string) {
  const match = /^M\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/.exec(path);
  if (!match) return null;
  return { x: Number(match[1]), y: Number(match[2]) };
}

function getStrokeMarkers(paths: string[]) {
  const placed: Array<{ x: number; y: number }> = [];
  return paths.map((path, index) => {
    const start = getStrokeStart(path);
    if (!start) return null;

    let marker = start;
    search: for (const radius of [6, 10, 16, 22, 28, 34]) {
      const candidates = Array.from({ length: 16 }, (_, step) => {
        const angle = ((index * 137.5 + step * 22.5) * Math.PI) / 180;
        return {
          x: start.x + Math.cos(angle) * radius,
          y: start.y + Math.sin(angle) * radius,
        };
      });

      for (const candidate of candidates) {
        const inBounds = candidate.x >= 6 && candidate.x <= 103
          && candidate.y >= 6 && candidate.y <= 103;
        const hasSpace = placed.every((other) => Math.hypot(candidate.x - other.x, candidate.y - other.y) >= 7.5);
        if (inBounds && hasSpace) {
          marker = candidate;
          break search;
        }
      }
    }

    placed.push(marker);
    return marker;
  });
}

export default function KanjiStrokeAnimation({ kanji, paths }: KanjiStrokeAnimationProps) {
  const [replayKey, setReplayKey] = useState(0);
  const markers = getStrokeMarkers(paths);

  return (
    <div className="mt-4 grid justify-items-center gap-3 rounded-xl bg-[var(--bg)] p-3 sm:p-4">
      <svg
        key={replayKey}
        viewBox="0 0 109 109"
        role="img"
        aria-label={`Hoạt ảnh thứ tự viết chữ ${kanji}, gồm ${paths.length} nét`}
        className="block h-auto w-full max-w-80"
      >
        {paths.map((path, index) => (
          <path
            key={`${kanji}-${index}`}
            d={path}
            pathLength={1}
            fill="none"
            stroke={STROKE_COLORS[index % STROKE_COLORS.length]}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1"
            strokeDashoffset="1"
            className="kanji-stroke-path"
            style={{ animationDelay: `${index * 0.45}s` }}
          />
        ))}
        {markers.map((marker, index) => marker && (
          <text
            key={`${kanji}-number-${index}`}
            x={marker.x}
            y={marker.y}
            fill="var(--ink)"
            stroke={STROKE_COLORS[index % STROKE_COLORS.length]}
            strokeWidth="0.8"
            paintOrder="stroke"
            fontSize="4"
            fontWeight="600"
            textAnchor="middle"
            dominantBaseline="central"
            aria-hidden="true"
          >
            {index + 1}
          </text>
        ))}
      </svg>
      <div className="flex w-full flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[var(--mut)]">
          {paths.length} nét · Số đánh dấu thứ tự viết; viền số trùng màu với nét tương ứng.
        </p>
        <button
          type="button"
          onClick={() => setReplayKey((key) => key + 1)}
          className="min-h-10 shrink-0 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 text-sm font-bold hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
        >
          Phát lại
        </button>
      </div>
    </div>
  );
}
