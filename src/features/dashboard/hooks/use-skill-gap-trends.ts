"use client";

import { useCallback, useEffect, useState } from "react";
import { dashboardService } from "../api/dashboard.service";
import type { SkillGapPoint } from "../types";

export function useSkillGapTrends() {
  const [trends, setTrends] = useState<SkillGapPoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSkillGapTrends = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await dashboardService.getSkillGapTrends();
      setTrends(data.trends);
      return data.trends;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load skill trends");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSkillGapTrends();
  }, [fetchSkillGapTrends]);

  return { trends, loading, error, fetchSkillGapTrends };
}
