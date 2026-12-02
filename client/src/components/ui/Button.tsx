import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "accent" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border border-[var(--btn-primary-border)] [box-shadow:var(--btn-primary-shadow)] hover:bg-[var(--btn-primary-hover)] hover:-translate-y-px active:translate-y-0 disabled:opacity-45 disabled:hover:translate-y-0",
  secondary:
    "bg-[var(--btn-secondary-bg)] text-[var(--btn-secondary-text)] border border-[var(--btn-secondary-border)] [box-shadow:var(--btn-secondary-shadow)] [backdrop-filter:var(--glass-2-blur)] hover:bg-[var(--btn-secondary-hover)] hover:border-[var(--border-glass-strong)] disabled:opacity-45",
  accent:
    "bg-[var(--btn-accent-bg)] text-[var(--btn-accent-text)] border border-[var(--btn-accent-border)] [box-shadow:var(--btn-accent-shadow)] hover:bg-[var(--btn-accent-hover)] hover:-translate-y-px active:translate-y-0 disabled:opacity-45 disabled:hover:translate-y-0",
  ghost:
    "bg-transparent text-[var(--text-secondary)] border border-transparent hover:bg-[var(--accent-cream-soft)] hover:text-[var(--text-primary)] disabled:opacity-45",
  danger:
    "bg-[var(--status-error-bg)] text-[var(--status-error)] border border-[var(--status-error-border)] hover:border-[var(--status-error)] disabled:opacity-45",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-9 px-4 text-sm gap-2",
  lg: "h-11 px-5 text-sm gap-2",
  icon: "h-9 w-9 p-0",
};

export function buttonClassName({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return `inline-flex items-center justify-center rounded-[var(--radius-control)] font-medium whitespace-nowrap transition-all duration-150 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-coral)] ${variants[variant]} ${sizes[size]} ${className}`;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, className })}
      {...props}
    />
  );
}
