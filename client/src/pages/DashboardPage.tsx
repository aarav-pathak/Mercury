import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { api, ApiError } from "../lib/api";
import { useAuth } from "../lib/auth";
import type { AuctionItem, BidItem, OwnerWalletData, ParticipantItem } from "../lib/types";
import { StatCard } from "../components/ui/StatCard";
import { Currency } from "../components/ui/Currency";
import { buttonClassName } from "../components/ui/Button";
import { WalletCard } from "../components/WalletCard";
import { BidHistory } from "../components/BidHistory";
import { LoadingState } from "../components/ui/LoadingState";
import { ErrorState } from "../components/ui/ErrorState";

export function DashboardPage() {
  const { user } = useAuth();
  const [wallet, setWallet] = useState<OwnerWalletData | null>(null);
  const [liveAuction, setLiveAuction] = useState<AuctionItem | null>(null);
  const [recentBids, setRecentBids] = useState<BidItem[]>([]);
  const [availableCount, setAvailableCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [auctionsRes, playersRes, activityRes] = await Promise.all([
        api<{ liveAuction: AuctionItem | null }>("/api/auctions"),
        api<{ total: number; items: ParticipantItem[] }>("/api/participants?status=AVAILABLE&limit=1"),
        api<{ items: BidItem[] }>("/api/auctions/activity/recent"),
      ]);
      setLiveAuction(auctionsRes.liveAuction);
      setAvailableCount(playersRes.total);
      setRecentBids(activityRes.items.slice(0, 8));

      if (user?.role === "OWNER") {
        const wRes = await api<{ wallet: OwnerWalletData }>("/api/wallet");
        setWallet(wRes.wallet);
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to load the dashboard.");
    } finally {
      setLoading(false);
    }
  }, [user?.role]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <LoadingState label="Loading dashboard" />;
  if (error) return <ErrorState message={error} onRetry={() => void load()} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Dashboard
          </h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Overview for {user?.name} ({user?.role})
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/players" className={buttonClassName({ variant: "secondary", size: "sm" })}>
            Browse players
          </Link>
          <Link to="/auction" className={buttonClassName({ variant: "primary", size: "sm" })}>
            <span>Enter auction ground</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Link>
        </div>
      </div>

      {user?.role === "OWNER" && wallet && (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <WalletCard wallet={wallet} className="h-full" />
          </div>
          <StatCard
            className="h-full lg:col-span-3"
            label="Available participants"
            value={availableCount}
            sublabel="Eligible for upcoming rounds"
          />
          <StatCard
            className="h-full lg:col-span-4"
            label="Live auction"
            value={
              liveAuction ? (
                <Currency amount={liveAuction.currentBid || liveAuction.startingBid} size="lg" />
              ) : (
                "None active"
              )
            }
            sublabel={liveAuction ? liveAuction.participant.displayName : "Waiting for admin to start"}
          />
        </div>
      )}

      {user?.role === "ADMIN" && (
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Available players" value={availableCount} />
          <StatCard
            label="Active auction"
            value={liveAuction ? liveAuction.participant.displayName : "None"}
            sublabel={liveAuction ? `Status: ${liveAuction.status}` : undefined}
          />
          <StatCard
            label="Admin console"
            value={
              <Link to="/admin" className={buttonClassName({ variant: "primary", size: "sm" })}>
                Open admin controls
              </Link>
            }
          />
        </div>
      )}

      <div>
        <h2 className="mb-3 font-display text-sm font-semibold text-[var(--text-primary)]">
          Recent auction bids
        </h2>
        <BidHistory bids={recentBids} />
      </div>
    </div>
  );
}
