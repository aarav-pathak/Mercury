import { useState, type ReactNode } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Gavel,
  Shield,
  Wallet,
  Activity,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../lib/auth";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { ThemeToggle } from "./ui/ThemeToggle";

export function AppShell({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["ADMIN", "OWNER", "TEAM_MANAGEMENT"] },
    { to: "/players", label: "Players", icon: Users, roles: ["ADMIN", "OWNER", "TEAM_MANAGEMENT"] },
    { to: "/auction", label: "Auction", icon: Gavel, roles: ["ADMIN", "OWNER", "TEAM_MANAGEMENT"] },
    { to: "/team", label: "My Team", icon: Shield, roles: ["OWNER", "TEAM_MANAGEMENT"] },
    { to: "/wallet", label: "Wallet", icon: Wallet, roles: ["OWNER", "TEAM_MANAGEMENT"] },
    { to: "/activity", label: "Activity", icon: Activity, roles: ["ADMIN", "OWNER", "TEAM_MANAGEMENT"] },
    { to: "/admin", label: "Admin", icon: Settings, roles: ["ADMIN"] },
  ].filter((item) => user && item.roles.includes(user.role));

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="relative min-h-screen text-[var(--text-primary)]">
      <div className="sticky top-0 z-30 px-3 pt-3 sm:px-6 sm:pt-4">
        <header className="glass-level-1 mx-auto max-w-[1440px] rounded-[var(--radius-container)] px-4 sm:px-5">
          <div className="flex h-14 items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-5">
              <NavLink to="/dashboard" className="flex shrink-0 items-center gap-2.5">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--accent-coral)]"
                  aria-hidden="true"
                />
                <span className="font-display text-base font-bold tracking-tight text-[var(--text-primary)]">
                  KAIZEN
                </span>
                <span className="hidden text-xs font-medium text-[var(--text-muted)] xl:inline">
                  Competitive Intelligence &amp; Auction Arena
                </span>
              </NavLink>

              <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-2 rounded-[var(--radius-control)] border px-3 py-1.5 text-xs font-medium transition-all duration-150 ${
                          isActive
                            ? "glass-level-3 text-[var(--text-primary)]"
                            : "border-transparent text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            className={`h-3.5 w-3.5 ${
                              isActive ? "text-[var(--accent-coral)]" : ""
                            }`}
                            strokeWidth={1.6}
                          />
                          <span>{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-2.5">
              {user && (
                <div className="hidden items-center gap-2 sm:flex">
                  <span className="max-w-32 truncate text-xs font-medium text-[var(--text-secondary)]">
                    {user.name}
                  </span>
                  <Badge tone="default">{user.role}</Badge>
                </div>
              )}

              <ThemeToggle />

              <div className="hidden sm:block">
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>Logout</span>
                </Button>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                className="glass-level-2 inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] text-[var(--text-primary)] lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-coral)]"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-4 w-4" strokeWidth={1.6} /> : <Menu className="h-4 w-4" strokeWidth={1.6} />}
              </button>
            </div>
          </div>
        </header>

        {mobileOpen && (
          <div className="glass-level-4 kaizen-drawer-enter mx-auto mt-2 max-w-[1440px] rounded-[var(--radius-card)] p-3 lg:hidden">
            {user && (
              <div className="mb-2 flex items-center justify-between border-b border-[var(--border-hairline)] px-2 pb-2 sm:hidden">
                <span className="text-xs font-medium text-[var(--text-primary)]">{user.name}</span>
                <Badge tone="default">{user.role}</Badge>
              </div>
            )}
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-[var(--radius-control)] px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[var(--accent-primary-soft)] text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                      }`
                    }
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 flex items-center gap-2.5 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)] cursor-pointer"
              >
                <LogOut className="h-4 w-4" strokeWidth={1.6} />
                <span>Logout</span>
              </button>
            </nav>
          </div>
        )}
      </div>

      <main
        key={location.pathname}
        className="kaizen-enter mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-7"
      >
        {children}
      </main>
    </div>
  );
}
