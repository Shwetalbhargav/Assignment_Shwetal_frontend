import React from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

import { useLogout } from "@/features/auth/hooks/useLogout";
import { useAuth } from "@/features/auth/AuthProvider";
import { Button } from "@/components/ui/Button";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const navItems = [
  { to: "/app", label: "Dashboard" },
  { to: "/app/tasks", label: "Tasks" },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const location = useLocation();
  const nav = useNavigate();
  const { user } = useAuth();
  const logout = useLogout();
  React.useEffect(() => {
    // Close drawer when route changes (mobile)
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Topbar */}
      <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border px-3 py-2 text-sm md:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              ☰
            </button>

            <Link to="/app" className="font-semibold">
              Collaborative Task Manager
            </Link>
          </div>

            <Button
                variant="secondary"
                disabled={logout.isPending}
                onClick={async () => {
                  await logout.mutateAsync();
                  nav("/login", { replace: true });
                }}
              >
                {logout.isPending ? "Signing out..." : `Logout${user?.name ? ` (${user.name})` : ""}`}
           </Button>

          
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-4 px-4 py-4">
        {/* Desktop sidebar */}
        <aside className="hidden w-64 shrink-0 md:block">
          <div className="sticky top-18 rounded-2xl border bg-white p-3">
            <nav className="space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/app"}
                  className={({ isActive }) =>
                    cx(
                      "block rounded-xl px-3 py-2 text-sm",
                      isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </aside>

        {/* Mobile drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full w-80 bg-white p-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="font-semibold">Menu</div>
                <button
                  type="button"
                  className="rounded-xl border px-3 py-2 text-sm"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close menu"
                >
                  ✕
                </button>
              </div>

              <nav className="mt-4 space-y-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/app"}
                    className={({ isActive }) =>
                      cx(
                        "block rounded-xl px-3 py-2 text-sm",
                        isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>
          </div>
        )}

        {/* Main */}
        <main className="min-w-0 flex-1">
          <div className="min-h-[calc(100vh-120px)]">{children}</div>
        </main>
      </div>
    </div>
  );
}
