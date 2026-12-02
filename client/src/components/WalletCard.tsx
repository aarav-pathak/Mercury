import type { OwnerWalletData } from "../lib/types";
import { Currency } from "./ui/Currency";

export function WalletCard({ wallet, className = "" }: { wallet: OwnerWalletData; className?: string }) {
  return (
    <div
      className={`glass-level-3 glass-spotlight flex flex-col justify-between rounded-[var(--radius-container)] p-5 sm:p-6 ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[var(--text-muted)]">Available KP balance</span>
          <span className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--accent-cream-soft)] px-2 py-0.5 font-mono text-xs font-medium text-[var(--text-primary)]">
            {wallet.acquiredCount} acquired
          </span>
        </div>
        <div className="mt-2.5">
          <Currency amount={wallet.availableBalance} size="xl" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-[var(--border-hairline)] pt-4">
        <div>
          <div className="text-xs text-[var(--text-muted)]">Reserved</div>
          <div className="mt-1">
            <Currency amount={wallet.reservedBalance} size="sm" />
          </div>
        </div>
        <div>
          <div className="text-xs text-[var(--text-muted)]">Spent</div>
          <div className="mt-1">
            <Currency amount={wallet.totalSpent} size="sm" />
          </div>
        </div>
        <div>
          <div className="text-xs text-[var(--text-muted)]">Initial</div>
          <div className="mt-1">
            <Currency amount={wallet.initialBalance} size="sm" />
          </div>
        </div>
      </div>
    </div>
  );
}
