import { useState } from "react";
import { CheckCircle2, ExternalLink } from "lucide-react";
import type { ParticipantItem } from "../lib/types";
import { CATEGORY_LABELS, formatYearLabel } from "../lib/auctionRules";
import { CODING_PLATFORMS, getPlatformProfileUrl } from "../lib/platforms";
import { Badge, type BadgeTone } from "./ui/Badge";

export function ParticipantHeader({ participant }: { participant: ParticipantItem }) {
  const [imgError, setImgError] = useState(false);
  const links = CODING_PLATFORMS.map((p) => {
    const handle = participant[p.key];
    const url = participant.platformLinks?.[p.platform] ?? getPlatformProfileUrl(handle, p.platform);
    return url ? { label: p.shortLabel, url, handle } : null;
  }).filter((item): item is { label: string; url: string; handle: string | undefined } => Boolean(item));

  const statusTone: BadgeTone =
    participant.auctionStatus === "LIVE"
      ? "accent"
      : participant.auctionStatus === "SOLD"
      ? "sage"
      : "default";

  return (
    <div className="glass-level-3 glass-spotlight flex flex-col justify-between gap-5 rounded-[var(--radius-container)] p-6 sm:flex-row sm:items-start">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {participant.avatar && !imgError ? (
          <img
            src={participant.avatar}
            alt={participant.displayName}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-16 w-16 shrink-0 rounded-full border border-[var(--border-glass-strong)] object-cover"
          />
        ) : (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--accent-cream-soft)] font-mono text-base font-semibold text-[var(--text-primary)]">
            {participant.displayName.slice(0, 2)}
          </div>
        )}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {participant.displayName}
            </h1>
            {participant.profileVerified && (
              <Badge tone="sage">
                <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Verified</span>
              </Badge>
            )}
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
            <span className="font-mono font-medium">{participant.participantId}</span>
            {participant.category && (
              <Badge tone="solid">{CATEGORY_LABELS[participant.category]}</Badge>
            )}
            {participant.year && <Badge>{formatYearLabel(participant.year)}</Badge>}
            {typeof participant.basePrice === "number" && (
              <Badge tone="muted">Base: {participant.basePrice.toLocaleString()} KP</Badge>
            )}
            {participant.ownerId && (
              <span>
                Owner: <strong className="font-semibold text-[var(--text-primary)]">{participant.ownerId.name}</strong>
              </span>
            )}
          </div>
          {participant.bio && (
            <p className="mt-2.5 max-w-2xl text-sm text-[var(--text-secondary)]">{participant.bio}</p>
          )}
          {links.length > 0 && (
            <div className="mt-3.5 flex flex-wrap gap-2">
              {links.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-coral)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <span>{item.label}</span>
                  <ExternalLink className="h-3 w-3 text-[var(--text-muted)]" strokeWidth={1.6} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="shrink-0">
        <Badge tone={statusTone}>{participant.auctionStatus}</Badge>
      </div>
    </div>
  );
}
