import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="glass-level-1 flex flex-col items-center justify-center rounded-[var(--radius-card)] px-6 py-10 text-center">
      <div className="font-display text-sm font-semibold text-[var(--text-primary)]">{title}</div>
      {description && <p className="mt-1.5 max-w-md text-xs text-[var(--text-muted)]">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
