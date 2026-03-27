"use client";

import { useCallback, useState } from "react";
import { integrationsService } from "../api/integrations.service";
import type {
  GitHubRepository,
  TriggerSyncResponse,
  UpdateGitHubRepositoryRequest,
} from "../types";

export function useGitHubSync() {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [repositoriesLoading, setRepositoriesLoading] = useState(false);
  const [repositoriesError, setRepositoriesError] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [updatingRepoId, setUpdatingRepoId] = useState<string | null>(null);

  const fetchRepositories = useCallback(async () => {
    setRepositoriesLoading(true);
    setRepositoriesError(null);
    try {
      const data = await integrationsService.listGitHubRepositories();
      setRepositories(data);
      return data;
    } catch (err) {
      setRepositoriesError(
        err instanceof Error
          ? err.message
          : "Failed to load GitHub repositories",
      );
      return [];
    } finally {
      setRepositoriesLoading(false);
    }
  }, []);

  const connectGitHub = useCallback(async () => {
    setConnecting(true);
    setRepositoriesError(null);
    try {
      const data = await integrationsService.connectGitHub();
      if (data.authorizationUrl) {
        window.location.href = data.authorizationUrl;
      }
      return data;
    } catch (err) {
      setRepositoriesError(
        err instanceof Error ? err.message : "Failed to connect GitHub",
      );
      return null;
    } finally {
      setConnecting(false);
    }
  }, []);

  const syncGitHub = useCallback(async (): Promise<TriggerSyncResponse | null> => {
    setSyncing(true);
    setRepositoriesError(null);
    try {
      return await integrationsService.syncGitHub();
    } catch (err) {
      setRepositoriesError(
        err instanceof Error ? err.message : "Failed to sync GitHub",
      );
      return null;
    } finally {
      setSyncing(false);
    }
  }, []);

  const updateRepository = useCallback(
    async (repoId: string, data: UpdateGitHubRepositoryRequest) => {
      setUpdatingRepoId(repoId);
      setRepositoriesError(null);
      try {
        const updated = await integrationsService.updateGitHubRepository(
          repoId,
          data,
        );
        setRepositories((prev) =>
          prev.map((repo) => (repo.id === updated.id ? updated : repo)),
        );
        return updated;
      } catch (err) {
        setRepositoriesError(
          err instanceof Error
            ? err.message
            : "Failed to update repository settings",
        );
        return null;
      } finally {
        setUpdatingRepoId(null);
      }
    },
    [],
  );

  return {
    repositories,
    repositoriesLoading,
    repositoriesError,
    connecting,
    syncing,
    updatingRepoId,
    fetchRepositories,
    connectGitHub,
    syncGitHub,
    updateRepository,
  };
}
