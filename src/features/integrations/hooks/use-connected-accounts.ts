"use client";

import { useCallback, useState } from "react";
import { integrationsService } from "../api/integrations.service";
import type { ConnectedAccount } from "../types";

export function useConnectedAccounts() {
  const [accounts, setAccounts] = useState<ConnectedAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [disconnectingAccountId, setDisconnectingAccountId] = useState<
    string | null
  >(null);

  const fetchAccounts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await integrationsService.listAccounts();
      setAccounts(data);
      return data;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load connected accounts",
      );
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const disconnectAccount = useCallback(async (accountId: string) => {
    setDisconnectingAccountId(accountId);
    setError(null);
    try {
      await integrationsService.disconnect(accountId);
      setAccounts((prev) => prev.filter((account) => account.id !== accountId));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to disconnect account");
      return false;
    } finally {
      setDisconnectingAccountId(null);
    }
  }, []);

  return {
    accounts,
    loading,
    error,
    disconnectingAccountId,
    fetchAccounts,
    disconnectAccount,
  };
}
