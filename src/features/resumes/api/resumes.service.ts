import { httpClient } from "@/core/api/http-client";
import type { ServiceRequestOptions } from "@/core/api/types";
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
  list(includeArchived = false, options?: ServiceRequestOptions) {
    const params = includeArchived ? "?archived=true" : "";
    return httpClient<Resume[]>(`/resumes${params}`, options);
  },

  getById(id: string, options?: ServiceRequestOptions) {
    return httpClient<ResumeDetail>(`/resumes/${id}`, options);
  },

  upload(file: File, title?: string, options?: ServiceRequestOptions): Promise<Resume> {
    const formData = new FormData();
    formData.append("file", file);
    if (title) formData.append("title", title);

    return httpClient<Resume>("/resumes", {
      method: "POST",
      body: formData,
      ...options,
    });
  },

  updateMetadata(
    id: string,
    data: UpdateResumeRequest,
    options?: ServiceRequestOptions,
  ) {
    return httpClient<ResumeDetail>(`/resumes/${id}`, {
      method: "PATCH",
      body: data,
      ...options,
    });
  },

  archive(id: string, options?: ServiceRequestOptions) {
    return httpClient<void>(`/resumes/${id}`, { method: "DELETE", ...options });
  },

  setDefault(id: string, options?: ServiceRequestOptions) {
    return httpClient<Resume>(`/resumes/${id}/set-default`, {
      method: "POST",
      ...options,
    });
  },

  triggerParse(resumeId: string, options?: ServiceRequestOptions) {
    return httpClient<ParseRun>(`/resumes/${resumeId}/parse`, {
      method: "POST",
      ...options,
    });
  },

  getParseRuns(resumeId: string, options?: ServiceRequestOptions) {
    return httpClient<ParseRun[]>(`/resumes/${resumeId}/parse-runs`, options);
  },

  getParseRunDetail(
    resumeId: string,
    parseRunId: string,
    options?: ServiceRequestOptions,
  ) {
    return httpClient<ParseRunDetail>(
      `/resumes/${resumeId}/parse-runs/${parseRunId}`,
      options,
    );
  },

  confirmParsedData(
    resumeId: string,
    parseRunId: string,
    data: ConfirmParsedDataRequest,
    options?: ServiceRequestOptions,
  ) {
    return httpClient<ConfirmParsedDataResponse>(
      `/resumes/${resumeId}/parse-runs/${parseRunId}/confirm`,
      { method: "POST", body: data, ...options },
    );
  },
};
