import type { Metadata } from "next";
import { LayoutDashboard } from "lucide-react";
import { AuthGuard } from "@/core/auth/auth-guard";
import { LogoutButton } from "@/features/auth/components/logout-button";

export const metadata: Metadata = {
  title: "Dashboard — JobMatchAI",
  description: "Your career intelligence dashboard.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-2 font-semibold text-foreground">
              <LayoutDashboard className="h-5 w-5 text-primary" />
              Dashboard
            </div>
            <LogoutButton />
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
      </div>
    </AuthGuard>
  );
}
