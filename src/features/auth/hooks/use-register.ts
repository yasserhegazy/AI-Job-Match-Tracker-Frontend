"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setTokens } from "@/core/auth/session";
import { authService } from "../api/auth.service";
import type { RegisterFormData } from "../schemas/auth.schema";

export function useRegister() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = async (data: RegisterFormData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await authService.register({
        email: data.email,
        password: data.password,
        fullName: data.fullName,
      });
      setTokens(response.access, response.refresh);
      router.push("/dashboard");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Registration failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return { register, loading, error };
}
