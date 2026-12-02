import { useEffect, useState, useCallback } from "react";
import { api, ApiError } from "../lib/api";
import type { OwnerWalletData } from "../lib/types";
import { WalletCard } from "../components/WalletCard";
import { DataTable } from "../components/ui/DataTable";
import { Currency } from "../components/ui/Currency";
import { Badge } from "../components/ui/Badge";
import { Pagination } from "../components/ui/Pagination";
import { LoadingState } from "../components/ui/LoadingState";
import { ErrorState } from "../components/ui/ErrorState";

interface WalletTx {
  id: string;
  type: string;
  amount: number;
  previousBalance: number;
  newBalance: number;
  reason: string;
  status: string;
  timestamp: string;
  participant?: { displayName: string; participantId: string } | null;
}

export function WalletPage() {
  const [wallet, setWallet] = useState<OwnerWalletData | null>(null);
  const [txs, setTxs] = useState<WalletTx[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [wRes, txRes] = await Promise.all([
        api<{ wallet: OwnerWalletData }>("/api/wallet"),
        api<{ items: WalletTx[]; total: number }>(`/api/wallet/transactions?page=${page}&limit=20`),
      ]);
      setWallet(wRes.wallet);
      setTxs(txRes.items);
      setTotal(txRes.total);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to load the wallet ledger.");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading && !wallet) return <LoadingState label="Loading wallet ledger" />;
  if (error) return <ErrorState message={error} onRetry={() => void load()} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          Wallet &amp; Ledger
        </h1>
        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
          Auditable Kaizen Points (KP) balance, reservations, and settlements
        </p>
      </div>

      {wallet && <WalletCard wallet={wallet} />}

      <div className="space-y-3">
        <h2 className="font-display text-sm font-semibold text-[var(--text-primary)]">
          Transaction ledger
        </h2>
        <DataTable
          rows={txs}
          rowKey={(r) => r.id}
          emptyTitle="No transactions"
          columns={[
            {
              key: "time",
              header: "Time",
              render: (r) => (
                <span className="whitespace-nowrap font-mono text-xs text-[var(--text-muted)] tabular-nums">
                  {new Date(r.timestamp).toLocaleString()}
                </span>
              ),
            },
            {
              key: "type",
              header: "Type",
              render: (r) => <Badge>{r.type}</Badge>,
            },
            {
              key: "reason",
              header: "Reason",
              render: (r) => (
                <div className="min-w-[13rem]">
                  <div className="text-xs font-medium text-[var(--text-primary)]">{r.reason}</div>
                  {r.participant && (
                    <div className="font-mono text-[11px] text-[var(--text-muted)]">
                      {r.participant.participantId} · {r.participant.displayName}
                    </div>
                  )}
                </div>
              ),
            },
            {
              key: "amount",
              header: "Amount",
              align: "right",
              render: (r) => <Currency amount={r.amount} size="sm" />,
            },
            {
              key: "balance",
              header: "Resulting balance",
              align: "right",
              render: (r) => <Currency amount={r.newBalance} size="sm" />,
            },
          ]}
        />
        <Pagination page={page} total={total} limit={20} onPageChange={setPage} />
      </div>
    </div>
  );
}
