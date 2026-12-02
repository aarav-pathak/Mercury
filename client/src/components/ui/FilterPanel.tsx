import type { ReactNode } from "react";

export function FilterPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`glass-level-3 flex flex-wrap items-center gap-3 rounded-[var(--radius-card)] p-4 ${className}`}
    >
      {children}
    </div>
  );
}
