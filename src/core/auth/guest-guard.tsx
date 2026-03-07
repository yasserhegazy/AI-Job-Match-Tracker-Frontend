"use client";

import { startTransition, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "./session";

export function GuestGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/dashboard");
    } else {
      startTransition(() => setChecked(true));
    }
  }, [router]);

  if (!checked) return null;

  return <>{children}</>;
}
