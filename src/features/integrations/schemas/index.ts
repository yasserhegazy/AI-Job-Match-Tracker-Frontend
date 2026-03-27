import { z } from "zod/v4";

export const integrationProviderSchema = z.enum(["github", "linkedin"]);

export const integrationConnectionStatusSchema = z.enum([
  "connected",
  "disconnected",
  "error",
]);

export const integrationSyncStatusSchema = z.enum([
  "pending",
  "processing",
  "completed",
  "failed",
]);

export const connectedAccountSchema = z.object({
  id: z.string().min(1),
  provider: integrationProviderSchema,
  status: integrationConnectionStatusSchema,
  displayName: z.string().optional().default(""),
  username: z.string().optional().default(""),
  avatarUrl: z.string().optional().default(""),
  connectedAt: z.string(),
  lastSyncedAt: z.string().nullable(),
});

export const integrationSyncRunSchema = z.object({
  id: z.string().min(1),
  accountId: z.string().min(1),
  provider: integrationProviderSchema,
  status: integrationSyncStatusSchema,
  triggeredBy: z.enum(["manual", "auto"]).default("manual"),
  startedAt: z.string().nullable(),
  completedAt: z.string().nullable(),
  createdAt: z.string(),
  errorMessage: z.string().nullable(),
});

export const githubRepositorySchema = z.object({
  id: z.string().min(1),
  name: z.string().default(""),
  fullName: z.string().default(""),
  htmlUrl: z.string().default(""),
  description: z.string().default(""),
  language: z.string().default(""),
  private: z.boolean().default(false),
  fork: z.boolean().default(false),
  stargazersCount: z.number().int().nonnegative().default(0),
  pushedAt: z.string().nullable().default(null),
  isSelected: z.boolean().default(false),
});

export const updateGitHubRepositorySchema = z.object({
  isSelected: z.boolean(),
});

export const connectIntegrationResponseSchema = z.object({
  authorizationUrl: z.string().nullable().default(null),
  connected: z.boolean().default(false),
  message: z.string().default(""),
});

export const triggerSyncResponseSchema = z.object({
  runId: z.string().nullable().default(null),
  status: integrationSyncStatusSchema.default("pending"),
  message: z.string().default(""),
});

export type ConnectedAccountForm = z.infer<typeof connectedAccountSchema>;
export type IntegrationSyncRunForm = z.infer<typeof integrationSyncRunSchema>;
export type GitHubRepositoryForm = z.infer<typeof githubRepositorySchema>;
export type UpdateGitHubRepositoryForm = z.infer<
  typeof updateGitHubRepositorySchema
>;
