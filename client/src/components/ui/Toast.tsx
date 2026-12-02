import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

interface ToastItem {
  id: number;
  message: string;
  tone: "default" | "error" | "success";
}

interface ToastContextValue {
  pushToast: (message: string, tone?: ToastItem["tone"]) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback((message: string, tone: ToastItem["tone"] = "default") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  return (
    <ToastContext.Provider value={{ pushToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex max-w-sm flex-col gap-2">
        {toasts.map((t) => {
          const Icon = t.tone === "error" ? AlertCircle : t.tone === "success" ? CheckCircle2 : Info;
          return (
            <div
              key={t.id}
              className={`glass-level-4 kaizen-toast-in flex items-center gap-3 rounded-[var(--radius-control)] px-4 py-3 text-sm ${
                t.tone === "error"
                  ? "border-[var(--status-error-border)] text-[var(--status-error)]"
                  : t.tone === "success"
                  ? "border-[var(--status-success-border)] text-[var(--status-success)]"
                  : "text-[var(--text-primary)]"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span className="flex-1 text-xs font-medium">{t.message}</span>
              <button
                type="button"
                onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
                className="rounded-[var(--radius-sm)] p-0.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="Dismiss"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
