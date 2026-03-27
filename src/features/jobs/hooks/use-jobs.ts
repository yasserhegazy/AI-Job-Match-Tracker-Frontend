"use client";

import { useCallback, useState } from "react";
import { jobsService } from "../api/jobs.service";
import type { Job, JobListParams } from "../types";

export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchJobs = useCallback(async (params?: JobListParams) => {
    setLoading(true);
    setError(null);

    try {
      const data = await jobsService.list(params);
      setJobs(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load jobs");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    jobs,
    loading,
    error,
    fetchJobs,
    setJobs,
  };
}
