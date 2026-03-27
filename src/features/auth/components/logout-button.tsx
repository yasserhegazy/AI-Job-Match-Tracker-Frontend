"use client";

import { LogOut } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { Button } from "@/shared/ui/button";

export function LogoutButton() {
  const { logout } = useAuth();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={logout}
      className="gap-2 text-muted hover:text-foreground"
    >
      <LogOut className="h-4 w-4" />
      Sign Out
    </Button>
  );
}
