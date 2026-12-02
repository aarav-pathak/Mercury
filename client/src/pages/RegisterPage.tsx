import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, ApiError } from "../lib/api";
import { useAuth } from "../lib/auth";
import { Button } from "../components/ui/Button";
import { ThemeToggle } from "../components/ui/ThemeToggle";

export function RegisterPage() {
  const { refreshMe } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ role: "OWNER", ...form }),
      });
      const user = await refreshMe();
      if (!user) {
        setError("Your account was created, but this browser could not verify the session. Sign in to continue.");
        return;
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="fixed right-4 top-4 z-20 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>

      <div className="glass-level-3 glass-spotlight kaizen-enter w-full max-w-lg rounded-[var(--radius-surface)] p-6 sm:p-8">
        <div className="border-b border-[var(--border-hairline)] pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-coral)]" aria-hidden="true" />
            <span className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
              KAIZEN
            </span>
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Create an account for the Competitive Intelligence &amp; Auction Arena
          </p>
        </div>

        <div className="glass-level-1 mt-4 grid grid-cols-2 gap-1 rounded-[var(--radius-control)] p-1 text-xs font-medium">
          <Link
            to="/login?portal=owner"
            className="rounded-[var(--radius-sm)] py-1.5 text-center text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            Sign in
          </Link>
          <span className="rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] py-1.5 text-center text-[var(--text-primary)] shadow-xs">
            Owner sign up
          </span>
        </div>

        <div className="mt-4">
          <p className="rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-surface-secondary)] px-3 py-2.5 text-xs text-[var(--text-secondary)]">
            Owner signup requires your email to be pre-registered by an Admin. Your wallet and team slot are activated automatically. Participants are added directly by the Admin.
          </p>
          <p className="mt-2.5 text-xs text-[var(--text-muted)]">
            Admin sign-up is restricted.{" "}
            <Link
              to="/admin/login"
              className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent-coral)] underline-offset-2"
            >
              Admin sign in
            </Link>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error && (
            <div
              role="alert"
              className="rounded-[var(--radius-control)] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] px-3 py-2.5 text-xs font-medium text-[var(--status-error)]"
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="register-name" className="block text-xs font-medium text-[var(--text-secondary)]">
              Owner / Team name
            </label>
            <input
              id="register-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Apex Syndicate"
              className="kaizen-input mt-1.5"
            />
          </div>

          <div>
            <label htmlFor="register-email" className="block text-xs font-medium text-[var(--text-secondary)]">
              Email
            </label>
            <input
              id="register-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="kaizen-input mt-1.5"
            />
          </div>

          <div>
            <label htmlFor="register-password" className="block text-xs font-medium text-[var(--text-secondary)]">
              Password (min 8 chars)
            </label>
            <input
              id="register-password"
              type="password"
              required
              minLength={8}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="kaizen-input mt-1.5"
            />
          </div>

          <Button type="submit" size="lg" className="mt-2 w-full" disabled={submitting}>
            {submitting ? "Creating account..." : "Complete Owner sign up"}
          </Button>
        </form>

        <div className="mt-5 border-t border-[var(--border-hairline)] pt-4 text-center text-xs text-[var(--text-muted)]">
          Already registered?{" "}
          <Link
            to="/login?portal=owner"
            className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent-coral)] underline-offset-2"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
