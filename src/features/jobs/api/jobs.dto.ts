import type { JobSourceType } from "../types";

export interface ListJobsRequest {
  search?: string;
  status?: string;
  sourceType?: JobSourceType | "all";
}

export interface CreateJobRequest {
  title?: string;
  sourceType: JobSourceType;
  sourceUrl?: string;
  rawText?: string;
}

export interface UpdateJobRequest {
  title?: string;
  sourceUrl?: string;
  rawText?: string;
}
