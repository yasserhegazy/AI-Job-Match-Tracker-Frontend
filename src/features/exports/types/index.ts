export type ExportFormat = "pdf" | "docx" | "txt" | "json";

export type ExportTaskStatusType =
  | "queued"
  | "pending"
  | "processing"
  | "completed"
  | "failed";

export interface ExportRequestPayload {
  resourceType: "resume_version" | "cover_letter" | string;
  resourceId: string;
  format: ExportFormat;
  options?: Record<string, unknown>;
}

export interface ExportRequestResponse {
  taskId: string;
}

export interface ExportStatus {
  id: string;
  type?: string;
  status: ExportTaskStatusType;
  resourceType?: string;
  resourceId?: string;
  progress?: number;
  artifactId?: string | null;
  downloadUrl?: string | null;
  error?: string | null;
}

export interface ExportDownloadInput {
  artifactId?: string;
  url?: string;
}
