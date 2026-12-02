import { useId, useState } from "react";
import type { RatingPoint } from "../../lib/types";
import { EmptyState } from "./EmptyState";
import { LoadingState } from "./LoadingState";

interface RatingGraphProps {
  data: RatingPoint[];
  loading?: boolean;
  height?: number;
}

export function RatingGraph({ data, loading = false, height = 220 }: RatingGraphProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const gradId = useId();

  if (loading) return <LoadingState label="Loading rating progression" />;
  if (!data || data.length === 0) {
    return <EmptyState title="No rating history" description="No contest history available for this platform." />;
  }

  const width = 600;
  const padL = 44;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const ratings = data.map((d) => d.rating);
  const minR = Math.min(...ratings);
  const maxR = Math.max(...ratings);
  const span = Math.max(100, maxR - minR);
  const yMin = Math.floor((minR - span * 0.1) / 50) * 50;
  const yMax = Math.ceil((maxR + span * 0.1) / 50) * 50;

  const points = data.map((d, i) => {
    const x = padL + (data.length === 1 ? innerW / 2 : (i / (data.length - 1)) * innerW);
    const y = padT + innerH - ((d.rating - yMin) / Math.max(1, yMax - yMin)) * innerH;
    return { x, y, ...d };
  });

  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const baselineY = (padT + innerH).toFixed(1);
  const areaD =
    points.length > 1
      ? `${pathD} L ${points[points.length - 1].x.toFixed(1)} ${baselineY} L ${points[0].x.toFixed(1)} ${baselineY} Z`
      : "";

  const yTicks = [yMin, Math.round((yMin + yMax) / 2), yMax];
  const hovered = hoverIdx !== null ? points[hoverIdx] : null;

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Rating progression chart"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent-peach)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--accent-peach)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {yTicks.map((tick) => {
          const y = padT + innerH - ((tick - yMin) / Math.max(1, yMax - yMin)) * innerH;
          return (
            <g key={tick}>
              <line
                x1={padL}
                y1={y}
                x2={width - padR}
                y2={y}
                stroke="var(--border-hairline)"
                strokeDasharray="3 3"
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-[var(--text-secondary)] font-mono text-[10px]"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {areaD && <path d={areaD} fill={`url(#${gradId})`} />}

        <path
          d={pathD}
          fill="none"
          stroke="var(--accent-coral)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((p, i) => (
          <g key={`${p.date}-${i}`}>
            {hoverIdx === i && (
              <circle
                cx={p.x}
                cy={p.y}
                r={8}
                fill="var(--accent-primary-soft)"
              />
            )}
            <circle
              cx={p.x}
              cy={p.y}
              r={hoverIdx === i ? 4.5 : 3}
              fill={hoverIdx === i ? "var(--accent-coral)" : "var(--bg-surface-solid)"}
              stroke="var(--accent-coral)"
              strokeWidth="1.75"
            />
            <circle
              cx={p.x}
              cy={p.y}
              r={12}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
            />
          </g>
        ))}

        {points.length > 0 && (
          <>
            <text
              x={padL}
              y={height - 6}
              textAnchor="start"
              className="fill-[var(--text-secondary)] font-mono text-[10px]"
            >
              {points[0].date}
            </text>
            <text
              x={width - padR}
              y={height - 6}
              textAnchor="end"
              className="fill-[var(--text-secondary)] font-mono text-[10px]"
            >
              {points[points.length - 1].date}
            </text>
          </>
        )}
      </svg>

      {hovered && (
        <div className="glass-level-3 mt-2 flex items-center justify-between rounded-[var(--radius-sm)] px-3 py-1.5 text-xs">
          <span className="truncate pr-3 text-[var(--text-secondary)]">
            {hovered.contestName || hovered.date}
          </span>
          <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
            {hovered.rating}
          </span>
        </div>
      )}
    </div>
  );
}
