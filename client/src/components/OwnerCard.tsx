import type { OwnerSummary } from "../lib/types";
import { Currency } from "./ui/Currency";
import { Badge } from "./ui/Badge";

export function OwnerCard({ owner }: { owner: OwnerSummary }) {
  return (
    <div className="glass-level-2 glass-card-interactive rounded-[var(--radius-card)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-[var(--text-muted)]">Owner #{owner.ownerNumber}</span>
        <Badge tone={owner.isActive ? "sage" : "muted"}>
          {owner.isActive ? "Active" : "Inactive"}
        </Badge>
      </div>
      <div className="mt-1.5 font-display text-sm font-semibold text-[var(--text-primary)]">{owner.name}</div>
      <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs">
        <span className="text-[var(--text-muted)]">Available</span>
        <Currency amount={owner.availableBalance} size="sm" />
      </div>
      <div className="mt-1.5 flex items-center justify-between text-xs">
        <span className="text-[var(--text-muted)]">Acquired</span>
        <span className="font-mono font-medium tabular-nums text-[var(--text-primary)]">{owner.acquiredCount}</span>
      </div>
    </div>
  );
}
