"use client";

import { useCallback, useState } from "react";
import { matchingService } from "../api/matching.service";
import type { RunAnalysisRequest, RunAnalysisResponse } from "../types";

export function useRunAnalysis() {
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RunAnalysisResponse | null>(null);

  const runAnalysis = useCallback(async (jobId: string, data: RunAnalysisRequest) => {
    setRunning(true);
    setError(null);

    try {
      const response = await matchingService.runAnalysis(jobId, data);
      setResult(response);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to start analysis");
      return null;
    } finally {
      setRunning(false);
    }
  }, []);

  return { runAnalysis, running, error, result };
}
