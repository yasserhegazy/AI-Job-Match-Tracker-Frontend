export type GenerationStatus =
  | "draft"
  | "pending"
  | "queued"
  | "processing"
  | "completed"
  | "failed";

export type CoverLetterTone =
  | "formal"
  | "professional"
  | "confident"
  | "conversational"
  | "enthusiastic";

export interface GenerateResumeVersionRequest {
  baseResumeId: string;
  analysisId?: string;
  template?: string;
}

export interface ResumeVersionSummary {
  id: string;
  title: string;
  status: GenerationStatus;
  jobId?: string | null;
  baseResumeId?: string | null;
  analysisId?: string | null;
  updatedAt: string;
  createdAt?: string;
}

export interface ATSRecommendation {
  id?: string;
  title: string;
  description: string;
  priority?: "low" | "medium" | "high" | string;
  keywords?: string[];
}

export interface ResumeVersionChange {
  id?: string;
  changeType: string;
  targetSection?: string | null;
  rationale?: string | null;
}

export interface ResumeVersionDetail extends ResumeVersionSummary {
  contentText?: string | null;
  atsRecommendations?: ATSRecommendation[];
  changes?: ResumeVersionChange[];
}

export interface ResumeVersionSection {
  id: string;
  sectionType: string;
  title: string;
  contentText: string;
  sortOrder: number;
}

export interface UpdateResumeVersionRequest {
  title?: string;
}

export interface UpdateResumeVersionSectionRequest {
  title?: string;
  contentText?: string;
  sortOrder?: number;
}

export interface GenerateCoverLetterRequest {
  baseResumeId: string;
  tone?: CoverLetterTone;
  additionalInstructions?: string;
}

export interface CoverLetterSummary {
  id: string;
  title: string;
  tone: CoverLetterTone;
  status: GenerationStatus;
  jobId?: string | null;
  baseResumeId?: string | null;
  updatedAt: string;
  createdAt?: string;
}

export interface CoverLetterDetail extends CoverLetterSummary {
  contentText: string;
}

export interface UpdateCoverLetterRequest {
  title?: string;
  tone?: CoverLetterTone;
  contentText?: string;
}
