interface CurrencyProps {
  amount: number;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeClasses: Record<NonNullable<CurrencyProps["size"]>, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-xl",
  xl: "text-3xl",
};

export function Currency({ amount, className = "", size = "md" }: CurrencyProps) {
  const formatted = new Intl.NumberFormat("en-US").format(Math.round(amount));
  return (
    <span
      className={`inline-flex items-baseline gap-1 font-mono tabular-nums font-semibold tracking-tight text-[var(--text-primary)] ${sizeClasses[size]} ${className}`}
    >
      <span className="text-[var(--accent-coral)]" aria-hidden="true">◈</span>
      <span>{formatted}</span>
      <span className="text-[0.78em] font-medium text-[var(--text-muted)]">KP</span>
    </span>
  );
}
