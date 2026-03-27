import { httpClient } from "@/core/api/http-client";
import type {
  CoverLetterDetail,
  CoverLetterSummary,
  GenerateCoverLetterRequest,
  GenerateResumeVersionRequest,
  ResumeVersionDetail,
  ResumeVersionSection,
  ResumeVersionSummary,
  UpdateCoverLetterRequest,
  UpdateResumeVersionRequest,
  UpdateResumeVersionSectionRequest,
} from "../types";

export const generationService = {
  generateResumeVersion(jobId: string, data: GenerateResumeVersionRequest) {
    return httpClient<ResumeVersionSummary>(`/jobs/${jobId}/resume-versions`, {
      method: "POST",
      body: data,
    });
  },

  listResumeVersions() {
    return httpClient<ResumeVersionSummary[]>("/resume-versions");
  },

  getResumeVersion(versionId: string) {
    return httpClient<ResumeVersionDetail>(`/resume-versions/${versionId}`);
  },

  updateResumeVersion(versionId: string, data: UpdateResumeVersionRequest) {
    return httpClient<ResumeVersionDetail>(`/resume-versions/${versionId}`, {
      method: "PATCH",
      body: data,
    });
  },

  listSections(versionId: string) {
    return httpClient<ResumeVersionSection[]>(
      `/resume-versions/${versionId}/sections`,
    );
  },

  updateSection(
    versionId: string,
    sectionId: string,
    data: UpdateResumeVersionSectionRequest,
  ) {
    return httpClient<ResumeVersionSection>(
      `/resume-versions/${versionId}/sections/${sectionId}`,
      {
        method: "PATCH",
        body: data,
      },
    );
  },

  generateCoverLetter(jobId: string, data: GenerateCoverLetterRequest) {
    return httpClient<CoverLetterSummary>(`/jobs/${jobId}/cover-letters`, {
      method: "POST",
      body: data,
    });
  },

  listCoverLetters() {
    return httpClient<CoverLetterSummary[]>("/cover-letters");
  },

  getCoverLetter(letterId: string) {
    return httpClient<CoverLetterDetail>(`/cover-letters/${letterId}`);
  },

  updateCoverLetter(letterId: string, data: UpdateCoverLetterRequest) {
    return httpClient<CoverLetterDetail>(`/cover-letters/${letterId}`, {
      method: "PATCH",
      body: data,
    });
  },

  deleteCoverLetter(letterId: string) {
    return httpClient<void>(`/cover-letters/${letterId}`, { method: "DELETE" });
  },
};
