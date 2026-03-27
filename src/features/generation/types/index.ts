export type GenerationStatus =
  | "queued"
  | "pending"
  | "processing"
  | "draft"
  | "completed"
  | "failed";

export interface ATSRecommendation {
  id?: string;
  title: string;
  description: string;
  priority?: "high" | "medium" | "low";
  keywords?: string[];
}

export interface ResumeVersionSection {
  id: string;
  resumeVersionId: string;
  sectionType: string;
  title: string | null;
  contentText: string | null;
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ResumeVersionChange {
  id?: string;
  changeType: string;
  targetSection?: string | null;
  beforeText?: string | null;
  afterText?: string | null;
  rationale?: string | null;
  createdAt?: string;
}

export interface ResumeVersionSummary {
  id: string;
  jobId: string | null;
  baseResumeId: string;
  type: string;
  title: string;
  status: GenerationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ResumeVersionDetail extends ResumeVersionSummary {
  sections?: ResumeVersionSection[];
  changes?: ResumeVersionChange[];
  atsRecommendations?: ATSRecommendation[];
}

export interface GenerateResumeVersionRequest {
  baseResumeId: string;
  analysisId?: string;
  template?: string;
}

export interface UpdateResumeVersionRequest {
  title?: string;
  status?: Exclude<GenerationStatus, "queued" | "pending" | "processing">;
}

export interface UpdateResumeVersionSectionRequest {
  title?: string | null;
  contentText?: string | null;
  sortOrder?: number;
}

export type CoverLetterTone =
  | "formal"
  | "professional"
  | "confident"
  | "conversational"
  | "enthusiastic";

export interface CoverLetterSummary {
  id: string;
  jobId: string;
  baseResumeId: string;
  title: string;
  tone: CoverLetterTone | string;
  contentText: string;
  status: GenerationStatus;
  createdAt: string;
  updatedAt: string;
}

export type CoverLetterDetail = CoverLetterSummary;

export interface GenerateCoverLetterRequest {
  baseResumeId: string;
  tone?: CoverLetterTone;
  additionalInstructions?: string;
}

export interface UpdateCoverLetterRequest {
  title?: string;
  tone?: CoverLetterTone;
  contentText?: string;
  status?: Exclude<GenerationStatus, "queued" | "pending" | "processing">;
}
