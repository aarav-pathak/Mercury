import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import type { ParticipantItem } from "../lib/types";
import { CATEGORY_LABELS, formatYearLabel } from "../lib/auctionRules";
import { Badge, type BadgeTone } from "./ui/Badge";
import { buttonClassName } from "./ui/Button";
import { Currency } from "./ui/Currency";

interface ParticipantCardProps {
  participant: ParticipantItem;
  canBid?: boolean;
}

export function ParticipantCard({ participant, canBid = false }: ParticipantCardProps) {
  const [imgError, setImgError] = useState(false);
  const cf = participant.statsSummary?.codeforcesRating;
  const lc = participant.statsSummary?.leetcodeRating;
  const cc = participant.statsSummary?.codechefRating;
  const solved = participant.statsSummary?.totalSolved ?? 0;

  const statusTone: BadgeTone =
    participant.auctionStatus === "LIVE"
      ? "accent"
      : participant.auctionStatus === "SOLD"
      ? "sage"
      : "default";

  return (
    <div className="glass-level-2 glass-card-interactive flex flex-col justify-between rounded-[var(--radius-card)] p-5">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {participant.avatar && !imgError ? (
              <img
                src={participant.avatar}
                alt={participant.displayName}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-11 w-11 shrink-0 rounded-full border border-[var(--border-glass-strong)] object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--accent-cream-soft)] font-mono text-xs font-semibold text-[var(--text-primary)]">
                {participant.displayName.slice(0, 2)}
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
                  {participant.displayName}
                </span>
                {participant.profileVerified && (
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary-ink)]"
                    strokeWidth={1.75}
                    aria-label="Verified profile"
                  />
                )}
              </div>
              <div className="font-mono text-xs text-[var(--text-muted)]">
                {participant.participantId}
              </div>
            </div>
          </div>
          <Badge tone={statusTone}>{participant.auctionStatus}</Badge>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          {participant.category && (
            <Badge tone="solid">{CATEGORY_LABELS[participant.category]}</Badge>
          )}
          {participant.year && <Badge>{formatYearLabel(participant.year)}</Badge>}
          {typeof participant.basePrice === "number" && (
            <Badge tone="muted">Base: {participant.basePrice.toLocaleString()} KP</Badge>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--border-hairline)] pt-3.5 text-xs">
          <div>
            <span className="text-[var(--text-muted)]">Codeforces</span>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[var(--text-primary)]">
              {cf ?? "—"}
            </div>
          </div>
          <div>
            <span className="text-[var(--text-muted)]">LeetCode</span>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[var(--text-primary)]">
              {lc ?? "—"}
            </div>
          </div>
          <div>
            <span className="text-[var(--text-muted)]">CodeChef</span>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[var(--text-primary)]">
              {cc ?? "—"}
            </div>
          </div>
          <div>
            <span className="text-[var(--text-muted)]">Solved</span>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[var(--text-primary)]">
              {solved}
            </div>
          </div>
        </div>

        {participant.activeAuction && (
          <div className="mt-3.5 flex items-center justify-between rounded-[var(--radius-control)] border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-3 py-2 text-xs">
            <span className="font-medium text-[var(--accent-primary-ink)]">Current bid</span>
            <Currency
              amount={participant.activeAuction.currentBid || participant.activeAuction.startingBid}
              size="sm"
            />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-hairline)] pt-3.5">
        <Link
          to={`/players/${participant.id}`}
          className={buttonClassName({ variant: "secondary", size: "sm", className: "flex-1" })}
        >
          View profile
        </Link>
        {canBid && participant.auctionStatus === "LIVE" && (
          <Link to="/auction" className={buttonClassName({ variant: "accent", size: "sm" })}>
            Bid
          </Link>
        )}
      </div>
    </div>
  );
}
