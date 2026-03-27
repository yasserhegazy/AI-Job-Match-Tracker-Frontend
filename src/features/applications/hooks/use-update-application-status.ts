"use client";

import { useCallback, useState } from "react";
import { applicationsService } from "../api/applications.service";
import { updateApplicationStatusSchema } from "../schemas";
import type { Application, ApplicationStatus } from "../types";

export function useUpdateApplicationStatus(defaultApplicationId?: string) {
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateStatus = useCallback(
    async (status: ApplicationStatus, applicationId?: string) => {
      const targetApplicationId = applicationId ?? defaultApplicationId;
      if (!targetApplicationId) {
        setError("Application ID is required");
        return null;
      }

      const parsed = updateApplicationStatusSchema.safeParse({ status });
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message ?? "Invalid status");
        return null;
      }

      setUpdating(true);
      setError(null);

      try {
        const updated = await applicationsService.update(targetApplicationId, {
          status: parsed.data.status,
        });
        return updated as Application;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to update application status",
        );
        return null;
      } finally {
        setUpdating(false);
      }
    },
    [defaultApplicationId],
  );

  return {
    updating,
    error,
    updateStatus,
  };
}
