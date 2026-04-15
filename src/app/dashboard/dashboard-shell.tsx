"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/core/utils/cn";
import { LogoutButton } from "@/features/auth/components/logout-button";
import {
  LayoutDashboard,
  User,
  FileText,
  Sparkles,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/profile", label: "Profile", icon: User },
  { href: "/dashboard/resumes", label: "Resumes", icon: FileText },
  { href: "/dashboard/resume-versions", label: "Resume Versions", icon: Sparkles },
  { href: "/dashboard/cover-letters", label: "Cover Letters", icon: Mail },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              className="sm:hidden rounded-md p-1.5 hover:bg-surface"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 font-semibold text-foreground"
            >
              <LayoutDashboard className="h-5 w-5 text-primary" />
              <span className="hidden sm:inline">JobMatchAI</span>
            </Link>
          </div>
          <LogoutButton />
        </div>
      </header>

      <div className="flex">
        <aside className="hidden sm:flex w-56 shrink-0 flex-col border-r border-border bg-background min-h-[calc(100vh-3.5rem)]">
          <nav className="flex flex-col gap-1 p-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-primary/10 text-primary"
                    : "text-muted hover:text-foreground hover:bg-surface",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        {mobileOpen && (
          <div className="fixed inset-0 z-30 sm:hidden">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setMobileOpen(false)}
            />
            <aside className="relative w-56 bg-background border-r border-border h-full">
              <nav className="flex flex-col gap-1 p-3 pt-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive(item.href)
                        ? "bg-primary/10 text-primary"
                        : "text-muted hover:text-foreground hover:bg-surface",
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                ))}
              </nav>
            </aside>
          </div>
        )}

        <main className="flex-1 px-4 py-8 sm:px-6 max-w-5xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
