export type IntegrationProvider = "github" | "linkedin";

export type IntegrationConnectionStatus = "connected" | "disconnected" | "error";

export type IntegrationSyncStatus =
  | "pending"
  | "processing"
  | "completed"
  | "failed";

export interface ConnectedAccount {
  id: string;
  provider: IntegrationProvider;
  status: IntegrationConnectionStatus;
  displayName: string;
  username: string;
  avatarUrl: string;
  connectedAt: string;
  lastSyncedAt: string | null;
}

export interface IntegrationSyncRun {
  id: string;
  accountId: string;
  provider: IntegrationProvider;
  status: IntegrationSyncStatus;
  triggeredBy: "manual" | "auto";
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
  errorMessage: string | null;
}

export interface GitHubRepository {
  id: string;
  name: string;
  fullName: string;
  htmlUrl: string;
  description: string;
  language: string;
  private: boolean;
  fork: boolean;
  stargazersCount: number;
  pushedAt: string | null;
  isSelected: boolean;
}

export interface UpdateGitHubRepositoryRequest {
  isSelected: boolean;
}

export interface ConnectIntegrationResponse {
  authorizationUrl: string | null;
  connected: boolean;
  message: string;
}

export interface TriggerSyncResponse {
  runId: string | null;
  status: IntegrationSyncStatus;
  message: string;
}
