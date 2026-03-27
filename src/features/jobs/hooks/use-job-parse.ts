"use client";

import { useCallback, useState } from "react";
import { jobsService } from "../api/jobs.service";

export function useJobParse() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const triggerParse = useCallback(async (jobId: string) => {
    setLoading(true);
    setError(null);

    try {
      const result = await jobsService.parse(jobId);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to start parsing");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    triggerParse,
    loading,
    error,
  };
}
