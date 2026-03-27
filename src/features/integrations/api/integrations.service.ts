import { httpClient } from "@/core/api/http-client";
import type {
  ConnectIntegrationResponse,
  ConnectedAccount,
  GitHubRepository,
  IntegrationSyncRun,
  TriggerSyncResponse,
  UpdateGitHubRepositoryRequest,
} from "../types";

export const integrationsService = {
  listAccounts() {
    return httpClient<ConnectedAccount[]>("/integrations");
  },

  disconnect(accountId: string) {
    return httpClient<void>(`/integrations/${accountId}`, { method: "DELETE" });
  },

  getSyncRuns(accountId: string) {
    return httpClient<IntegrationSyncRun[]>(
      `/integrations/${accountId}/sync-runs`,
    );
  },

  connectGitHub() {
    return httpClient<ConnectIntegrationResponse>(
      "/integrations/github/connect",
      { method: "POST" },
    );
  },

  syncGitHub() {
    return httpClient<TriggerSyncResponse>("/integrations/github/sync", {
      method: "POST",
    });
  },

  listGitHubRepositories() {
    return httpClient<GitHubRepository[]>("/integrations/github/repositories");
  },

  updateGitHubRepository(repoId: string, data: UpdateGitHubRepositoryRequest) {
    return httpClient<GitHubRepository>(
      `/integrations/github/repositories/${repoId}`,
      {
        method: "PATCH",
        body: data,
      },
    );
  },

  connectLinkedIn() {
    return httpClient<ConnectIntegrationResponse>(
      "/integrations/linkedin/connect",
      { method: "POST" },
    );
  },

  syncLinkedIn() {
    return httpClient<TriggerSyncResponse>("/integrations/linkedin/sync", {
      method: "POST",
    });
  },
};
