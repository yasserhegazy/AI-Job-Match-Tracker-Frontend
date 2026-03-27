"use client";

import { useCallback, useEffect, useState } from "react";
import { dashboardService } from "../api/dashboard.service";
import type { DashboardPipelineStats, ResumeInsight } from "../types";

export function useResumeInsights() {
  const [insights, setInsights] = useState<ResumeInsight[]>([]);
  const [pipelineStats, setPipelineStats] =
    useState<DashboardPipelineStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchResumeInsights = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [resumeData, pipelineData] = await Promise.all([
        dashboardService.getResumeInsights(),
        dashboardService.getPipelineStats(),
      ]);
      setInsights(resumeData.insights);
      setPipelineStats(pipelineData);
      return { insights: resumeData.insights, pipelineStats: pipelineData };
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load dashboard insights",
      );
      return { insights: [], pipelineStats: null };
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchResumeInsights();
  }, [fetchResumeInsights]);

  return { insights, pipelineStats, loading, error, fetchResumeInsights };
}
