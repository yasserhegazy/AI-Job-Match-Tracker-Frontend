export type AnalysisStatus =
  | "pending"
  | "processing"
  | "completed"
  | "failed"
  | "queued";

export interface AnalysisScoreComponent {
  id?: string;
  component?: string;
  componentName?: string;
  score: number;
  weight?: number | null;
  explanationText?: string | null;
}

export interface AnalysisSummary {
  id: string;
  jobId: string;
  baseResumeId: string;
  status: AnalysisStatus;
  overallScore: number | null;
  summaryText?: string | null;
  jobTitle?: string;
  companyName?: string;
  createdAt: string;
  updatedAt?: string;
  startedAt?: string | null;
  completedAt?: string | null;
}

export interface AnalysisDetail extends AnalysisSummary {
  scoreBreakdown: AnalysisScoreComponent[];
  recommendations?: string[];
}

export interface AnalysisStrength {
  id: string;
  strengthText: string;
  evidenceType?: string | null;
  evidenceRefId?: string | null;
  sortOrder?: number;
}

export interface AnalysisGap {
  id: string;
  gapType: string;
  gapText: string;
  severity?: string | null;
  skillId?: string | null;
  sortOrder?: number;
}

export interface AnalysisEvidenceItem {
  id: string;
  evidenceSource: string;
  sourceEntityType: string;
  sourceEntityId?: string | null;
  jobRequirementId?: string | null;
  excerptText?: string | null;
  confidenceScore?: number | null;
  isInferred?: boolean;
  componentName?: string;
  detail?: string | null;
}

export interface RunAnalysisRequest {
  baseResumeId: string;
  forceRegenerate?: boolean;
}

export type RunAnalysisResponse = AnalysisSummary;

export interface ListAnalysesParams {
  status?: AnalysisStatus;
  jobId?: string;
  baseResumeId?: string;
  limit?: number;
  offset?: number;
}

export interface PaginatedAnalysesResponse {
  count?: number;
  next?: string | null;
  previous?: string | null;
  results: AnalysisSummary[];
}

export type AnalysesResponse = AnalysisSummary[] | PaginatedAnalysesResponse;
