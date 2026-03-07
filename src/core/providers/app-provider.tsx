"use client";

import { ThemeProvider } from "./theme-provider";
import { ToastProvider } from "@/shared/ui/toast";

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>{children}</ToastProvider>
    </ThemeProvider>
  );
}
