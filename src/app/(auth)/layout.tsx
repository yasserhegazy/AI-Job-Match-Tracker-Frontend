import Link from "next/link";
import { Sparkles } from "lucide-react";
import { GuestGuard } from "@/core/auth/guest-guard";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <GuestGuard>
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
        {/* Background accents */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl" />
        </div>

        <Link
          href="/"
          className="mb-8 flex items-center gap-2 text-xl font-bold text-foreground transition-colors hover:text-primary"
        >
          <Sparkles className="h-6 w-6 text-primary" />
          JobMatchAI
        </Link>

        {children}
      </div>
    </GuestGuard>
  );
}
