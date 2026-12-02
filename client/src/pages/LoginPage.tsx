import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, Gavel, ShieldCheck, type LucideIcon } from "lucide-react";
import { api, ApiError } from "../lib/api";
import { useAuth } from "../lib/auth";
import type { UserRole } from "../lib/types";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { ThemeToggle } from "../components/ui/ThemeToggle";

type LoginPortalRole = "OWNER" | "ADMIN";

const PORTALS: Record<LoginPortalRole, { title: string; description: string; icon: LucideIcon }> = {
  OWNER: {
    title: "Team owner",
    description: "Your team, wallet and bids",
    icon: Gavel,
  },
  ADMIN: {
    title: "Admin",
    description: "Manage the entire event",
    icon: ShieldCheck,
  },
};

const PORTAL_ROLES: LoginPortalRole[] = ["OWNER", "ADMIN"];

function getPortalRole(value: string | null): LoginPortalRole {
  return value?.toUpperCase() === "ADMIN" ? "ADMIN" : "OWNER";
}

function roleName(role: string): string {
  switch (role) {
    case "ADMIN":
      return "Admin";
    case "OWNER":
      return "Team owner";
    case "PARTICIPANT":
      return "Participant";
    default:
      return "another";
  }
}

export function LoginPage() {
  const { refreshMe } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const portalRole = getPortalRole(searchParams.get("portal"));
  const portal = PORTALS[portalRole];
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const selectPortal = (role: UserRole) => {
    setSearchParams({ portal: role.toLowerCase() }, { replace: true });
    setError("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const result = await api<{ user: { role: string } }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      if (result.user.role === "PARTICIPANT") {
        await api("/api/auth/logout", { method: "POST" }).catch(() => {});
        setError("Participant portal is disabled. Participants are managed by the Admin.");
        return;
      }
      if (result.user.role !== portalRole) {
        try {
          await api("/api/auth/logout", { method: "POST" });
        } catch (logoutError) {
          const detail = logoutError instanceof ApiError ? ` ${logoutError.message}` : "";
          setError(
            `This account is for the ${roleName(result.user.role)} portal, but its session could not be cleared. Refresh the page and choose the matching portal.${detail}`
          );
          return;
        }
        setError(
          `This account is for the ${roleName(result.user.role)} portal. Choose that portal and sign in again.`
        );
        return;
      }

      const user = await refreshMe();
      if (!user) {
        setError("Your credentials were accepted, but this browser could not verify the session. Check cookie settings and try again.");
        return;
      }
      navigate(user.role === "ADMIN" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="fixed right-4 top-4 z-20 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>

      <div className="glass-level-3 glass-spotlight kaizen-enter w-full max-w-md rounded-[var(--radius-surface)] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-coral)]" aria-hidden="true" />
              <span className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
                KAIZEN
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Competitive Intelligence &amp; Auction Arena
            </p>
          </div>
          <Badge tone="sage">Secure access</Badge>
        </div>

        <div className="mt-5">
          <h1 className="font-display text-base font-semibold tracking-tight text-[var(--text-primary)]">
            Choose your portal
          </h1>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Sign in with the account type assigned to you.</p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5" role="group" aria-label="Choose a sign-in portal">
          {PORTAL_ROLES.map((role) => {
            const option = PORTALS[role];
            const Icon = option.icon;
            const selected = role === portalRole;
            return (
              <button
                key={role}
                type="button"
                aria-pressed={selected}
                onClick={() => selectPortal(role)}
                className={`flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-[var(--radius-card)] border p-3 text-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-coral)] ${
                  selected
                    ? "border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--text-primary)]"
                    : "glass-level-1 text-[var(--text-muted)] hover:border-[var(--border-glass-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${selected ? "text-[var(--accent-coral)]" : ""}`}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span className="font-display text-xs font-semibold">{option.title}</span>
                <span className="text-[11px] leading-tight text-[var(--text-secondary)]">{option.description}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5">
          <h2 className="font-display text-sm font-semibold text-[var(--text-primary)]">
            Sign in to {portal.title}
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">{portal.description}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 text-xs">
          <span className="font-medium text-[var(--text-primary)]">Sign in</span>
          {portalRole === "ADMIN" ? (
            <span className="text-[var(--text-muted)]">Admin access is provisioned</span>
          ) : (
            <Link
              to={`/register?portal=${portalRole.toLowerCase()}`}
              className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent-coral)] underline-offset-2 hover:text-[var(--accent-primary-ink)]"
            >
              Create {portalRole === "OWNER" ? "owner" : "participant"} account
            </Link>
          )}
        </div>

        {portalRole === "ADMIN" && (
          <p className="mt-3 rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-surface-secondary)] px-3 py-2.5 text-xs text-[var(--text-secondary)]">
            Admin accounts are created through secure provisioning. Public admin sign-up is disabled.
          </p>
        )}
        {portalRole === "OWNER" && (
          <p className="mt-3 rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-surface-secondary)] px-3 py-2.5 text-xs text-[var(--text-secondary)]">
            Team owner sign-up is available only for email addresses pre-approved by an Admin.
          </p>
        )}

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
            <label htmlFor="login-email" className="block text-xs font-medium text-[var(--text-secondary)]">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="kaizen-input mt-1.5"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-medium text-[var(--text-secondary)]">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="kaizen-input pr-10"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" strokeWidth={1.6} /> : <Eye className="h-4 w-4" strokeWidth={1.6} />}
              </button>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <div className="mt-5 border-t border-[var(--border-hairline)] pt-4 text-center text-xs text-[var(--text-muted)]">
          {portalRole === "ADMIN" ? (
            <>Need an administrator account? Contact the platform administrator.</>
          ) : (
            <>
              New to KAIZEN?{" "}
              <Link
                to="/register?portal=owner"
                className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent-coral)] underline-offset-2"
              >
                Sign up as a team owner
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
