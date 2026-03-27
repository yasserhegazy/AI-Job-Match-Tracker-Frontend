"use client";

import { useCallback, useState } from "react";
import { matchingService } from "../api/matching.service";
import type { AnalysisDetail } from "../types";

export function useAnalysis() {
  const [analysis, setAnalysis] = useState<AnalysisDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalysis = useCallback(async (analysisId: string) => {
    setLoading(true);
    setError(null);

    try {
      const data = await matchingService.getAnalysis(analysisId);
      setAnalysis(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load analysis");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { analysis, loading, error, fetchAnalysis };
}
