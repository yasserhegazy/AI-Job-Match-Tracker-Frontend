"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { clearTokens, getRefreshToken } from "@/core/auth/session";
import { authService } from "../api/auth.service";
import type { AuthUser } from "../types/auth.types";

export function useAuth() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchUser = async () => {
    try {
      const data = await authService.getMe();
      setUser(data);
      return data;
    } catch {
      setUser(null);
      return null;
    }
  };

  const logout = async () => {
    try {
      const refresh = getRefreshToken();
      if (refresh) {
        await authService.logout(refresh);
      }
    } catch {
      // Ignore logout errors
    } finally {
      clearTokens();
      setUser(null);
      router.push("/login");
    }
  };

  return { user, setUser, loading, setLoading, fetchUser, logout };
}
