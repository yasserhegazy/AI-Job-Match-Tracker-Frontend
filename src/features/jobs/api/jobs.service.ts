import { getAccessToken } from "@/core/auth/session";
import { httpClient } from "@/core/api/http-client";
import { appConfig } from "@/core/config/app-config";
import type { Job, JobCreateResult, JobRequirement, JobSkill } from "../types";
import { jobListSchema, jobSchema } from "../schemas";
import type {
  CreateJobRequest,
  ListJobsRequest,
  UpdateJobRequest,
} from "./jobs.dto";

function toQuery(params?: ListJobsRequest): string {
  if (!params) return "";

  const query = new URLSearchParams();
  if (params.search?.trim()) query.set("search", params.search.trim());
  if (params.status && params.status !== "all") query.set("status", params.status);
  if (params.sourceType && params.sourceType !== "all") {
    query.set("sourceType", params.sourceType);
  }

  const queryString = query.toString();
  return queryString ? `?${queryString}` : "";
}

function parseJob(data: unknown): Job {
  const parsed = jobSchema.safeParse(data);
  if (parsed.success) return parsed.data;

  return {
    id: String((data as { id?: unknown })?.id ?? ""),
    title: null,
    companyName: null,
    location: null,
    workModel: null,
    experienceLevel: null,
    sourceType: "text",
    sourceUrl: null,
    rawText: null,
    status: "draft",
    description: null,
    responsibilities: [],
    requirements: [],
    benefits: [],
    archivedAt: null,
    createdAt: "",
    updatedAt: "",
  };
}

function normalizeRequirement(item: unknown): JobRequirement | null {
  if (typeof item === "string") {
    const text = item.trim();
    return text ? { text } : null;
  }

  if (item && typeof item === "object") {
    const candidate = item as Record<string, unknown>;
    const text =
      typeof candidate.text === "string"
        ? candidate.text
        : typeof candidate.requirement === "string"
          ? candidate.requirement
          : typeof candidate.name === "string"
            ? candidate.name
            : "";

    if (!text.trim()) return null;

    return {
      id: typeof candidate.id === "string" ? candidate.id : undefined,
      text: text.trim(),
      type: typeof candidate.type === "string" ? candidate.type : null,
    };
  }

  return null;
}

function normalizeSkill(item: unknown): JobSkill | null {
  if (typeof item === "string") {
    const name = item.trim();
    return name ? { name } : null;
  }

  if (item && typeof item === "object") {
    const candidate = item as Record<string, unknown>;
    const name =
      typeof candidate.name === "string"
        ? candidate.name
        : typeof candidate.skill === "string"
          ? candidate.skill
          : "";

    if (!name.trim()) return null;

    return {
      id: typeof candidate.id === "string" ? candidate.id : undefined,
      name: name.trim(),
      required:
        typeof candidate.required === "boolean" ? candidate.required : undefined,
    };
  }

  return null;
}

export const jobsService = {
  async list(params?: ListJobsRequest) {
    const data = await httpClient<unknown[]>(`/jobs${toQuery(params)}`);
    const parsed = jobListSchema.safeParse(data);
    if (parsed.success) return parsed.data;
    return (data ?? []).map((item) => parseJob(item));
  },

  async create(payload: CreateJobRequest): Promise<JobCreateResult> {
    const token = getAccessToken();
    const res = await fetch(`${appConfig.apiBaseUrl}/jobs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(payload),
    });

    let body: unknown = null;
    try {
      body = await res.json();
    } catch {
      body = null;
    }

    if (!res.ok) {
      const message =
        typeof body === "object" && body && "message" in body
          ? String((body as { message?: unknown }).message)
          : "Failed to create job";
      throw new Error(message);
    }

    return {
      job: parseJob(body),
      statusCode: res.status,
      isProcessing: res.status === 202,
    };
  },

  async getById(id: string) {
    const data = await httpClient<unknown>(`/jobs/${id}`);
    return parseJob(data);
  },

  async update(id: string, payload: UpdateJobRequest) {
    const data = await httpClient<unknown>(`/jobs/${id}`, {
      method: "PATCH",
      body: payload,
    });
    return parseJob(data);
  },

  archive(id: string) {
    return httpClient<void>(`/jobs/${id}`, { method: "DELETE" });
  },

  parse(id: string) {
    return httpClient<{ status?: string }>(`/jobs/${id}/parse`, {
      method: "POST",
    });
  },

  async getRequirements(id: string) {
    const data = await httpClient<unknown>(`/jobs/${id}/requirements`);
    if (Array.isArray(data)) {
      return data
        .map(normalizeRequirement)
        .filter((item): item is JobRequirement => Boolean(item));
    }

    const requirements =
      data && typeof data === "object" && "requirements" in data
        ? (data as { requirements?: unknown }).requirements
        : [];

    if (!Array.isArray(requirements)) return [];

    return requirements
      .map(normalizeRequirement)
      .filter((item): item is JobRequirement => Boolean(item));
  },

  async getSkills(id: string) {
    const data = await httpClient<unknown>(`/jobs/${id}/skills`);
    if (Array.isArray(data)) {
      return data.map(normalizeSkill).filter((item): item is JobSkill => Boolean(item));
    }

    const skills =
      data && typeof data === "object" && "skills" in data
        ? (data as { skills?: unknown }).skills
        : [];

    if (!Array.isArray(skills)) return [];

    return skills.map(normalizeSkill).filter((item): item is JobSkill => Boolean(item));
  },
};
