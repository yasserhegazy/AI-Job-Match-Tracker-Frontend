"use client";

import { useCallback, useState } from "react";
import { jobsService } from "../api/jobs.service";
import type { JobCreateResult } from "../types";
import type { CreateJobRequest } from "../api/jobs.dto";

export function useCreateJob() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<JobCreateResult | null>(null);

  const createJob = useCallback(async (payload: CreateJobRequest) => {
    setLoading(true);
    setError(null);

    try {
      const created = await jobsService.create(payload);
      setResult(created);
      return created;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create job");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    createJob,
    loading,
    error,
    result,
  };
}
