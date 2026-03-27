import { httpClient } from "@/core/api/http-client";
import type {
  AnalysesResponse,
  AnalysisDetail,
  AnalysisEvidenceItem,
  AnalysisGap,
  AnalysisStrength,
  ListAnalysesParams,
  RunAnalysisRequest,
  RunAnalysisResponse,
} from "../types";

function toQueryString(params?: ListAnalysesParams) {
  if (!params) return "";

  const query = new URLSearchParams();
  if (params.status) query.set("status", params.status);
  if (params.jobId) query.set("jobId", params.jobId);
  if (params.baseResumeId) query.set("baseResumeId", params.baseResumeId);
  if (typeof params.limit === "number") query.set("limit", String(params.limit));
  if (typeof params.offset === "number") query.set("offset", String(params.offset));

  const q = query.toString();
  return q ? `?${q}` : "";
}

export const matchingService = {
  runAnalysis(jobId: string, data: RunAnalysisRequest) {
    return httpClient<RunAnalysisResponse>(`/jobs/${jobId}/analysis`, {
      method: "POST",
      body: data,
    });
  },

  listAnalyses(params?: ListAnalysesParams) {
    return httpClient<AnalysesResponse>(`/analyses${toQueryString(params)}`);
  },

  getAnalysis(analysisId: string) {
    return httpClient<AnalysisDetail>(`/analyses/${analysisId}`);
  },

  getEvidence(analysisId: string) {
    return httpClient<AnalysisEvidenceItem[]>(`/analyses/${analysisId}/evidence`);
  },

  getGaps(analysisId: string) {
    return httpClient<AnalysisGap[]>(`/analyses/${analysisId}/gaps`);
  },

  getStrengths(analysisId: string) {
    return httpClient<AnalysisStrength[]>(`/analyses/${analysisId}/strengths`);
  },
};
