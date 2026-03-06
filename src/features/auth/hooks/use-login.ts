"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setTokens } from "@/core/auth/session";
import { authService } from "../api/auth.service";
import type { LoginFormData } from "../schemas/auth.schema";

export function useLogin() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (data: LoginFormData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await authService.login({
        email: data.email,
        password: data.password,
      });
      setTokens(response.access, response.refresh);
      router.push("/dashboard");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Login failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}
