import type { AuctionStatus } from "../lib/types";
import { Badge, type BadgeTone } from "./ui/Badge";

export function AuctionStatusBadge({ status }: { status: AuctionStatus }) {
  const tone: BadgeTone =
    status === "LIVE"
      ? "accent"
      : status === "PAUSED"
      ? "warning"
      : status === "CANCELLED"
      ? "error"
      : status === "COMPLETED"
      ? "sage"
      : "default";

  return (
    <Badge tone={tone}>
      {status === "LIVE" && (
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-coral)]" aria-hidden="true" />
      )}
      <span>{status}</span>
    </Badge>
  );
}
