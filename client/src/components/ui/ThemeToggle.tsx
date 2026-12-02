import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useTheme, type ThemePreference } from "../../lib/theme";

interface ThemeOption {
  value: ThemePreference;
  label: string;
  icon: LucideIcon;
}

const OPTIONS: ThemeOption[] = [
  { value: "light", label: "Light theme", icon: Sun },
  { value: "dark", label: "Dark theme", icon: Moon },
  { value: "system", label: "System theme", icon: Monitor },
];

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { preference, setPreference } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme mode"
      className={`glass-level-2 inline-flex items-center gap-0.5 rounded-[var(--radius-control)] p-1 ${className}`}
    >
      {OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const active = preference === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            title={opt.label}
            aria-label={opt.label}
            aria-pressed={active}
            onClick={() => setPreference(opt.value)}
            className={`relative inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-coral)] ${
              active
                ? "border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] text-[var(--text-primary)] shadow-xs"
                : "border border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Icon className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
