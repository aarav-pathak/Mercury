import type { BidItem } from "../lib/types";
import { Currency } from "./ui/Currency";
import { EmptyState } from "./ui/EmptyState";

export function BidHistory({ bids }: { bids: BidItem[] }) {
  if (bids.length === 0) {
    return <EmptyState title="No bids yet" description="Bids placed on this participant will appear here." />;
  }

  return (
    <div className="glass-level-2 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-[var(--radius-card)]">
      {bids.map((b, idx) => (
        <div
          key={b.id}
          className={`flex items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-[var(--bg-surface-hover)] ${
            idx === 0 ? "bg-[var(--accent-primary-soft)]" : ""
          }`}
        >
          <div className="min-w-0">
            <div className="truncate font-medium text-[var(--text-primary)]">
              {b.owner?.ownerNumber ? `#${b.owner.ownerNumber} ` : ""}
              {b.owner?.name ?? "Owner"}
            </div>
            <div className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
              {new Date(b.timestamp).toLocaleTimeString()}
            </div>
          </div>
          <Currency amount={b.amount} size="sm" />
        </div>
      ))}
    </div>
  );
}
