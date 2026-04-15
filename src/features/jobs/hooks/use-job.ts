"use client";

import { useCallback, useState } from "react";
import { jobsService } from "../api/jobs.service";
import type { Job } from "../types";

export function useJob() {
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchJob = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);

    try {
      const data = await jobsService.getById(id);
      setJob(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load job");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    job,
    loading,
    error,
    fetchJob,
    setJob,
  };
}
