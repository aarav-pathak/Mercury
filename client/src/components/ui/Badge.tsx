import type { ReactNode } from "react";

export type BadgeTone = "default" | "solid" | "muted" | "accent" | "sage" | "success" | "warning" | "error";

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const tones: Record<BadgeTone, string> = {
  default: "bg-[var(--accent-cream-soft)] text-[var(--text-primary)] border-[var(--border-hairline)]",
  solid: "bg-[var(--bg-surface-inverse)] text-[var(--text-inverse)] border-transparent",
  muted: "bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-hairline)]",
  accent: "bg-[var(--accent-primary-soft)] text-[var(--accent-primary-ink)] border-[var(--accent-primary-border)]",
  sage: "bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary-ink)] border-[var(--accent-secondary-border)]",
  success: "bg-[var(--status-success-bg)] text-[var(--status-success)] border-[var(--status-success-border)]",
  warning: "bg-[var(--status-warning-bg)] text-[var(--status-warning)] border-[var(--status-warning-border)]",
  error: "bg-[var(--status-error-bg)] text-[var(--status-error)] border-[var(--status-error-border)]",
};

export function Badge({ children, tone = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 text-xs font-medium tracking-tight whitespace-nowrap ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
