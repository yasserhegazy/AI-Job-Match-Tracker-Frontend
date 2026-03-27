"use client";

import { useCallback, useState } from "react";
import { integrationsService } from "../api/integrations.service";
import type { TriggerSyncResponse } from "../types";

export function useLinkedInSync() {
  const [connecting, setConnecting] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connectLinkedIn = useCallback(async () => {
    setConnecting(true);
    setError(null);
    try {
      const data = await integrationsService.connectLinkedIn();
      if (data.authorizationUrl) {
        window.location.href = data.authorizationUrl;
      }
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to connect LinkedIn");
      return null;
    } finally {
      setConnecting(false);
    }
  }, []);

  const syncLinkedIn = useCallback(
    async (): Promise<TriggerSyncResponse | null> => {
      setSyncing(true);
      setError(null);
      try {
        return await integrationsService.syncLinkedIn();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to sync LinkedIn");
        return null;
      } finally {
        setSyncing(false);
      }
    },
    [],
  );

  return {
    connecting,
    syncing,
    error,
    connectLinkedIn,
    syncLinkedIn,
  };
}
