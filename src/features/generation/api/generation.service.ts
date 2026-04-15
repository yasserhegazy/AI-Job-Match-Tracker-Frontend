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

function toStringOrNull(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function toStringOrEmpty(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function toNumberOrDefault(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function toCoverLetterTone(
  value: unknown,
): CoverLetterSummary["tone"] {
  if (
    value === "formal" ||
    value === "professional" ||
    value === "confident" ||
    value === "conversational" ||
    value === "enthusiastic"
  ) {
    return value;
  }
  return "professional";
}

function normalizeGenerationStatus(value: unknown): ResumeVersionSummary["status"] {
  if (
    value === "draft" ||
    value === "pending" ||
    value === "queued" ||
    value === "processing" ||
    value === "completed" ||
    value === "failed"
  ) {
    return value;
  }
  return "draft";
}

function mapResumeVersionSummary(data: unknown): ResumeVersionSummary {
  const item = (data ?? {}) as Record<string, unknown>;
  return {
    id: toStringOrEmpty(item.id),
    title: toStringOrEmpty(item.title),
    status: normalizeGenerationStatus(item.status),
    jobId: toStringOrNull(item.jobId ?? item.job_id),
    baseResumeId: toStringOrNull(item.baseResumeId ?? item.base_resume_id),
    analysisId: toStringOrNull(item.analysisId ?? item.analysis_id),
    updatedAt: toStringOrEmpty(item.updatedAt ?? item.updated_at),
    createdAt: toStringOrNull(item.createdAt ?? item.created_at) ?? undefined,
  };
}

function mapResumeVersionDetail(data: unknown): ResumeVersionDetail {
  const item = (data ?? {}) as Record<string, unknown>;
  const base = mapResumeVersionSummary(item);
  const recommendationsRaw = item.atsRecommendations ?? item.ats_recommendations;
  const changesRaw = item.changes;

  return {
    ...base,
    contentText: toStringOrNull(item.contentText ?? item.content_text),
    atsRecommendations: Array.isArray(recommendationsRaw)
      ? recommendationsRaw.map((rec) => {
          const entry = (rec ?? {}) as Record<string, unknown>;
          const keywords = Array.isArray(entry.keywords)
            ? entry.keywords.filter((k): k is string => typeof k === "string")
            : [];
          return {
            id: toStringOrNull(entry.id) ?? undefined,
            title: toStringOrEmpty(entry.title),
            description: toStringOrEmpty(entry.description),
            priority:
              typeof entry.priority === "string" ? entry.priority : undefined,
            keywords,
          };
        })
      : [],
    changes: Array.isArray(changesRaw)
      ? changesRaw.map((change) => {
          const entry = (change ?? {}) as Record<string, unknown>;
          return {
            id: toStringOrNull(entry.id) ?? undefined,
            changeType: toStringOrEmpty(entry.changeType ?? entry.change_type),
            targetSection: toStringOrNull(
              entry.targetSection ?? entry.target_section,
            ),
            rationale: toStringOrNull(entry.rationale),
          };
        })
      : [],
  };
}

function mapResumeVersionSection(data: unknown): ResumeVersionSection {
  const item = (data ?? {}) as Record<string, unknown>;
  return {
    id: toStringOrEmpty(item.id),
    sectionType: toStringOrEmpty(item.sectionType ?? item.section_type),
    title: toStringOrEmpty(item.title),
    contentText: toStringOrEmpty(item.contentText ?? item.content_text),
    sortOrder: toNumberOrDefault(item.sortOrder ?? item.sort_order, 0),
  };
}

function mapCoverLetterSummary(data: unknown): CoverLetterSummary {
  const item = (data ?? {}) as Record<string, unknown>;
  return {
    id: toStringOrEmpty(item.id),
    title: toStringOrEmpty(item.title),
    tone: toCoverLetterTone(item.tone),
    status: normalizeGenerationStatus(item.status),
    jobId: toStringOrNull(item.jobId ?? item.job_id),
    baseResumeId: toStringOrNull(item.baseResumeId ?? item.base_resume_id),
    updatedAt: toStringOrEmpty(item.updatedAt ?? item.updated_at),
    createdAt: toStringOrNull(item.createdAt ?? item.created_at) ?? undefined,
  };
}

function mapCoverLetterDetail(data: unknown): CoverLetterDetail {
  const item = (data ?? {}) as Record<string, unknown>;
  return {
    ...mapCoverLetterSummary(item),
    contentText: toStringOrEmpty(item.contentText ?? item.content_text),
  };
}

export const generationService = {
  async listResumeVersions() {
    const data = await httpClient<unknown>("/resume-versions");
    const list = Array.isArray(data)
      ? data
      : data &&
          typeof data === "object" &&
          Array.isArray((data as { results?: unknown[] }).results)
        ? ((data as { results: unknown[] }).results ?? [])
        : [];
    return list.map(mapResumeVersionSummary);
  },

  async generateResumeVersion(
    jobId: string,
    payload: GenerateResumeVersionRequest,
  ) {
    const data = await httpClient<unknown>(`/jobs/${jobId}/resume-versions`, {
      method: "POST",
      body: payload,
    });
    return mapResumeVersionSummary(data);
  },

  async getResumeVersion(versionId: string) {
    const data = await httpClient<unknown>(`/resume-versions/${versionId}`);
    return mapResumeVersionDetail(data);
  },

  async updateResumeVersion(
    versionId: string,
    payload: UpdateResumeVersionRequest,
  ) {
    const data = await httpClient<unknown>(`/resume-versions/${versionId}`, {
      method: "PATCH",
      body: payload,
    });
    return mapResumeVersionDetail(data);
  },

  async listSections(versionId: string) {
    const data = await httpClient<unknown>(`/resume-versions/${versionId}/sections`);
    const list = Array.isArray(data)
      ? data
      : data &&
          typeof data === "object" &&
          Array.isArray((data as { sections?: unknown[] }).sections)
        ? ((data as { sections: unknown[] }).sections ?? [])
        : [];
    return list.map(mapResumeVersionSection);
  },

  async updateSection(
    versionId: string,
    sectionId: string,
    payload: UpdateResumeVersionSectionRequest,
  ) {
    const data = await httpClient<unknown>(
      `/resume-versions/${versionId}/sections/${sectionId}`,
      {
        method: "PATCH",
        body: payload,
      },
    );
    return mapResumeVersionSection(data);
  },

  async listCoverLetters() {
    const data = await httpClient<unknown>("/cover-letters");
    const list = Array.isArray(data)
      ? data
      : data &&
          typeof data === "object" &&
          Array.isArray((data as { results?: unknown[] }).results)
        ? ((data as { results: unknown[] }).results ?? [])
        : [];
    return list.map(mapCoverLetterSummary);
  },

  async generateCoverLetter(
    jobId: string,
    payload: GenerateCoverLetterRequest,
  ) {
    const data = await httpClient<unknown>(`/jobs/${jobId}/cover-letters`, {
      method: "POST",
      body: payload,
    });
    return mapCoverLetterSummary(data);
  },

  async getCoverLetter(letterId: string) {
    const data = await httpClient<unknown>(`/cover-letters/${letterId}`);
    return mapCoverLetterDetail(data);
  },

  async updateCoverLetter(
    letterId: string,
    payload: UpdateCoverLetterRequest,
  ) {
    const data = await httpClient<unknown>(`/cover-letters/${letterId}`, {
      method: "PATCH",
      body: payload,
    });
    return mapCoverLetterDetail(data);
  },

  deleteCoverLetter(letterId: string) {
    return httpClient<void>(`/cover-letters/${letterId}`, { method: "DELETE" });
  },
};
