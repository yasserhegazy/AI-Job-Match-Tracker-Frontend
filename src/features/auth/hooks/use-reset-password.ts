"use client";

import { useState } from "react";
import { authService } from "../api/auth.service";
import type { ResetPasswordFormData } from "../schemas/auth.schema";

export function useResetPassword() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const resetPassword = async (
    uid: string,
    token: string,
    data: ResetPasswordFormData,
  ) => {
    setLoading(true);
    setError(null);

    try {
      await authService.resetPassword({
        uid,
        token,
        password: data.password,
      });
      setSuccess(true);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Password reset failed. The link may have expired.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return { resetPassword, loading, error, success };
}
