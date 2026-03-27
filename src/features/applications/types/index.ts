export type ApplicationStatus =
  | "saved"
  | "applied"
  | "screening"
  | "interviewing"
  | "offer"
  | "hired"
  | "rejected"
  | "withdrawn"
  | (string & {});

export const APPLICATION_STATUS_OPTIONS: Array<{
  value: ApplicationStatus;
  label: string;
}> = [
  { value: "saved", label: "Saved" },
  { value: "applied", label: "Applied" },
  { value: "screening", label: "Screening" },
  { value: "interviewing", label: "Interviewing" },
  { value: "offer", label: "Offer" },
  { value: "hired", label: "Hired" },
  { value: "rejected", label: "Rejected" },
  { value: "withdrawn", label: "Withdrawn" },
];

export interface Application {
  id: string;
  companyName: string;
  jobTitle: string;
  location?: string | null;
  jobUrl?: string | null;
  salaryRange?: string | null;
  status: ApplicationStatus;
  appliedAt?: string | null;
  source?: string | null;
  createdAt: string;
  updatedAt: string;
  notesCount?: number;
  eventsCount?: number;
  lastActivityAt?: string | null;
}

export type ApplicationSummary = Application;

export interface ApplicationNote {
  id: string;
  applicationId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationEvent {
  id: string;
  applicationId: string;
  type: string;
  title: string;
  description?: string | null;
  occurredAt: string;
  metadata?: Record<string, unknown> | null;
}

export interface ApplicationHistoryItem {
  id: string;
  applicationId: string;
  field: string;
  fromValue?: string | null;
  toValue?: string | null;
  changedAt: string;
  changedBy?: string | null;
}

export interface ApplicationTimelineItem {
  id: string;
  source: "event" | "history";
  title: string;
  description?: string;
  occurredAt: string;
  metadata?: Record<string, unknown>;
}

export interface CreateApplicationRequest {
  companyName: string;
  jobTitle: string;
  status?: ApplicationStatus;
  location?: string;
  jobUrl?: string;
  salaryRange?: string;
  appliedAt?: string;
  source?: string;
}

export interface UpdateApplicationRequest {
  companyName?: string;
  jobTitle?: string;
  status?: ApplicationStatus;
  location?: string | null;
  jobUrl?: string | null;
  salaryRange?: string | null;
  appliedAt?: string | null;
  source?: string | null;
}

export interface UpdateApplicationStatusRequest {
  status: ApplicationStatus;
}

export interface ListApplicationsFilters {
  status?: string;
  search?: string;
}

export interface CreateApplicationNoteRequest {
  content: string;
}

export interface UpdateApplicationNoteRequest {
  content: string;
}

export interface ApplicationsFilters {
  search: string;
  status: string;
}

export type ApplicationsViewMode = "board" | "list";
