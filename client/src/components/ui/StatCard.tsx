import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: ReactNode;
  sublabel?: string;
  className?: string;
}

export function StatCard({ label, value, sublabel, className = "" }: StatCardProps) {
  return (
    <div
      className={`glass-level-2 glass-card-interactive flex flex-col justify-between rounded-[var(--radius-card)] p-5 ${className}`}
    >
      <div>
        <div className="text-xs font-medium text-[var(--text-muted)]">{label}</div>
        <div className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] tabular-nums">
          {value}
        </div>
      </div>
      {sublabel && <div className="mt-2 text-xs text-[var(--text-secondary)]">{sublabel}</div>}
    </div>
  );
}
