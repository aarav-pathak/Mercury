import { Loader2 } from "lucide-react";

export function LoadingState({ label = "Loading" }: { label?: string }) {
  return (
    <div className="glass-level-2 flex items-center justify-center gap-2.5 rounded-[var(--radius-card)] p-8 text-sm font-medium text-[var(--text-secondary)]">
      <Loader2 className="h-4 w-4 animate-spin text-[var(--accent-coral)]" strokeWidth={1.75} aria-hidden="true" />
      <span>{label}...</span>
    </div>
  );
}
