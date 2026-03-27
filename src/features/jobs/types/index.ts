export type JobSourceType = "text" | "url";

export type JobStatus =
  | "draft"
  | "processing"
  | "ready"
  | "parsed"
  | "failed"
  | "archived";

export interface Job {
  id: string;
  title: string | null;
  companyName: string | null;
  location: string | null;
  workModel: "remote" | "hybrid" | "onsite" | null;
  experienceLevel: "entry" | "mid" | "senior" | "lead" | "principal" | null;
  sourceType: JobSourceType;
  sourceUrl: string | null;
  rawText: string | null;
  status: JobStatus;
  description: string | null;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface JobRequirement {
  id?: string;
  text: string;
  type?: string | null;
}

export interface JobSkill {
  id?: string;
  name: string;
  required?: boolean;
}

export interface JobListParams {
  search?: string;
  status?: JobStatus | "all";
  sourceType?: JobSourceType | "all";
}

export interface JobCreateResult {
  job: Job;
  statusCode: number;
  isProcessing: boolean;
}
