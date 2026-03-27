"use client";

import { useCallback, useEffect, useState } from "react";
import { dashboardService } from "../api/dashboard.service";
import type { DashboardOverview } from "../types";

export function useDashboardOverview() {
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOverview = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await dashboardService.getOverview();
      setOverview(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  return { overview, loading, error, fetchOverview };
}
