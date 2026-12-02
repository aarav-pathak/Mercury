import { AlertCircle } from "lucide-react";
import { Button } from "./Button";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="glass-level-2 flex flex-col items-center justify-center rounded-[var(--radius-card)] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] px-6 py-8 text-center"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--status-error-border)] bg-[var(--bg-surface)]">
        <AlertCircle className="h-5 w-5 text-[var(--status-error)]" strokeWidth={1.5} />
      </div>
      <p className="mt-3 text-sm font-medium text-[var(--status-error)]">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" className="mt-4" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}
