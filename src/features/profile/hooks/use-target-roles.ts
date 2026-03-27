"use client";

import { useState, useCallback } from "react";
import { profileService } from "../api/profile.service";
import type { TargetRole } from "../types";

export function useTargetRoles() {
  const [roles, setRoles] = useState<TargetRole[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRoles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await profileService.getTargetRoles();
      setRoles(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load roles");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const saveRoles = useCallback(
    async (roleNames: { roleName: string; priority?: number }[]) => {
      setLoading(true);
      setError(null);
      try {
        const data = await profileService.setTargetRoles({ roles: roleNames });
        setRoles(data);
        return data;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to save roles");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return { roles, loading, error, fetchRoles, saveRoles };
}
