import { httpClient } from "@/core/api/http-client";
import { appConfig } from "@/core/config/app-config";
import { getAccessToken } from "@/core/auth/session";
import type {
  ExportDownloadInput,
  ExportRequestPayload,
  ExportRequestResponse,
  ExportStatus,
  ExportTaskStatusType,
} from "../types";

// TODO: confirm final backend route names for exports if they differ.
const EXPORTS_ENDPOINT = "/exports";
const TASKS_ENDPOINT = "/tasks";

function normalizeTaskId(response: Record<string, unknown>) {
  const taskId =
    (typeof response.taskId === "string" && response.taskId) ||
    (typeof response.id === "string" && response.id) ||
    "";

  if (!taskId) {
    throw new Error("Export request did not return a task id");
  }

  return taskId;
}

function normalizeStatus(response: Record<string, unknown>): ExportStatus {
  const id =
    (typeof response.id === "string" && response.id) ||
    (typeof response.taskId === "string" && response.taskId) ||
    "";

  if (!id) {
    throw new Error("Invalid export status response");
  }

  const status =
    typeof response.status === "string"
      ? (response.status as ExportTaskStatusType)
      : "pending";

  return {
    id,
    type: typeof response.type === "string" ? response.type : undefined,
    status,
    resourceType:
      typeof response.resourceType === "string" ? response.resourceType : undefined,
    resourceId:
      typeof response.resourceId === "string" ? response.resourceId : undefined,
    progress: typeof response.progress === "number" ? response.progress : undefined,
    artifactId:
      typeof response.artifactId === "string"
        ? response.artifactId
        : typeof response.resourceId === "string" && response.resourceType === "export"
          ? response.resourceId
          : null,
    downloadUrl:
      typeof response.downloadUrl === "string"
        ? response.downloadUrl
        : typeof response.url === "string"
          ? response.url
          : null,
    error: typeof response.error === "string" ? response.error : null,
  };
}

function authHeaders() {
  const token = getAccessToken();
  const headers: Record<string, string> = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export const exportsService = {
  async requestExport(payload: ExportRequestPayload): Promise<ExportRequestResponse> {
    const response = await httpClient<Record<string, unknown>>(EXPORTS_ENDPOINT, {
      method: "POST",
      body: payload,
    });

    return { taskId: normalizeTaskId(response) };
  },

  async getExportStatus(taskId: string): Promise<ExportStatus> {
    const response = await httpClient<Record<string, unknown>>(
      `${TASKS_ENDPOINT}/${taskId}`,
    );

    return normalizeStatus(response);
  },

  async downloadExport(input: ExportDownloadInput): Promise<Blob> {
    const endpoint = input.url || (input.artifactId ? `${EXPORTS_ENDPOINT}/${input.artifactId}` : "");

    if (!endpoint) {
      throw new Error("Missing artifact id or URL for export download");
    }

    const url = endpoint.startsWith("http")
      ? endpoint
      : `${appConfig.apiBaseUrl}${endpoint}`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        ...authHeaders(),
      },
    });

    if (!response.ok) {
      throw new Error("Failed to download export");
    }

    return response.blob();
  },
};
