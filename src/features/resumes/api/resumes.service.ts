import { httpClient } from "@/core/api/http-client";
import { appConfig } from "@/core/config/app-config";
import { getAccessToken } from "@/core/auth/session";
import type {
  Resume,
  ResumeDetail,
  ParseRun,
  ParseRunDetail,
  ConfirmParsedDataRequest,
  ConfirmParsedDataResponse,
} from "../types";
import type { UpdateResumeRequest } from "./resumes.dto";

export const resumeService = {
  list(includeArchived = false) {
    const params = includeArchived ? "?archived=true" : "";
    return httpClient<Resume[]>(`/resumes${params}`);
  },

  getById(id: string) {
    return httpClient<ResumeDetail>(`/resumes/${id}`);
  },

  async upload(file: File, title?: string): Promise<Resume> {
    const formData = new FormData();
    formData.append("file", file);
    if (title) formData.append("title", title);

    const url = `${appConfig.apiBaseUrl}/resumes`;
    const token = getAccessToken();
    const res = await fetch(url, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Upload failed");
    }

    return res.json();
  },

  updateMetadata(id: string, data: UpdateResumeRequest) {
    return httpClient<ResumeDetail>(`/resumes/${id}`, {
      method: "PATCH",
      body: data,
    });
  },

  archive(id: string) {
    return httpClient<void>(`/resumes/${id}`, { method: "DELETE" });
  },

  setDefault(id: string) {
    return httpClient<Resume>(`/resumes/${id}/set-default`, { method: "POST" });
  },

  triggerParse(resumeId: string) {
    return httpClient<ParseRun>(`/resumes/${resumeId}/parse`, {
      method: "POST",
    });
  },

  getParseRuns(resumeId: string) {
    return httpClient<ParseRun[]>(`/resumes/${resumeId}/parse-runs`);
  },

  getParseRunDetail(resumeId: string, parseRunId: string) {
    return httpClient<ParseRunDetail>(
      `/resumes/${resumeId}/parse-runs/${parseRunId}`,
    );
  },

  confirmParsedData(
    resumeId: string,
    parseRunId: string,
    data: ConfirmParsedDataRequest,
  ) {
    return httpClient<ConfirmParsedDataResponse>(
      `/resumes/${resumeId}/parse-runs/${parseRunId}/confirm`,
      { method: "POST", body: data },
    );
  },
};
