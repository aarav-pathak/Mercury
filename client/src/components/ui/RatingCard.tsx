import { ExternalLink } from "lucide-react";
import { getPlatformProfileUrl } from "../../lib/platforms";
import { Badge } from "./Badge";

interface RatingCardProps {
  platform: string;
  handle: string;
  rating: number | null;
  maxRating?: number | null;
  rank?: string;
  solved?: number | null;
  syncStatus: string;
  errorMessage?: string;
  isMockData?: boolean;
}

export function RatingCard({
  platform,
  handle,
  rating,
  maxRating,
  rank,
  solved,
  syncStatus,
  errorMessage,
  isMockData,
}: RatingCardProps) {
  const unavailable = syncStatus === "UNAVAILABLE" || syncStatus === "ERROR";
  const synced = syncStatus === "SYNCED";
  const profileUrl = getPlatformProfileUrl(handle, platform);

  return (
    <div className="glass-level-2 glass-card-interactive rounded-[var(--radius-card)] p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
          {platform}
        </span>
        <div className="flex items-center gap-1.5">
          {isMockData && <Badge tone="muted">Sample data</Badge>}
          <Badge tone={unavailable ? "muted" : synced ? "sage" : "default"}>{syncStatus}</Badge>
        </div>
      </div>

      <div className="mt-1.5 font-mono text-xs text-[var(--text-muted)]">
        {profileUrl ? (
          <a
            href={profileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-2 transition-colors hover:text-[var(--text-primary)]"
          >
            <span>@{handle}</span>
            <ExternalLink className="h-3 w-3" strokeWidth={1.6} />
          </a>
        ) : handle ? (
          `@${handle}`
        ) : (
          "No handle linked"
        )}
      </div>

      {unavailable ? (
        <p className="mt-4 text-xs text-[var(--text-muted)]">
          {errorMessage || "Platform data unavailable."}
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--border-hairline)] pt-3.5">
          <div>
            <div className="text-xs text-[var(--text-muted)]">Rating</div>
            <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[var(--text-primary)]">
              {rating ?? "—"}
            </div>
          </div>
          <div>
            <div className="text-xs text-[var(--text-muted)]">Peak / Rank</div>
            <div className="mt-0.5 font-mono text-sm font-medium tabular-nums text-[var(--text-secondary)]">
              {maxRating ?? "—"} {rank ? `(${rank})` : ""}
            </div>
          </div>
          {solved !== null && solved !== undefined && (
            <div className="col-span-2 border-t border-[var(--border-hairline)] pt-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--text-muted)]">Solved</span>
                <span className="font-mono text-sm font-semibold tabular-nums text-[var(--text-primary)]">
                  {solved}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
