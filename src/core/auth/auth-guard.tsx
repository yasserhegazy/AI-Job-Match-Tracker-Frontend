"use client";

import { startTransition, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "./session";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace("/login");
    } else {
      startTransition(() => setChecked(true));
    }
  }, [router]);

  if (!checked) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return <>{children}</>;
}
