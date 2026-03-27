"use client";

import { useCallback, useState } from "react";
import { integrationsService } from "../api/integrations.service";
import type { IntegrationSyncRun } from "../types";

export function useIntegrationSyncRuns() {
  const [syncRuns, setSyncRuns] = useState<IntegrationSyncRun[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSyncRuns = useCallback(async (accountId: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await integrationsService.getSyncRuns(accountId);
      setSyncRuns(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load sync runs");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    syncRuns,
    loading,
    error,
    fetchSyncRuns,
  };
}
