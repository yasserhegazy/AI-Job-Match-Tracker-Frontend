import { httpClient } from "@/core/api/http-client";
import type { ServiceRequestOptions } from "@/core/api/types";
import type {
  Application,
  ApplicationEvent,
  ApplicationHistoryItem,
  ApplicationNote,
  CreateApplicationNoteRequest,
  CreateApplicationRequest,
  ListApplicationsFilters,
  UpdateApplicationNoteRequest,
  UpdateApplicationRequest,
} from "../types";

function buildQuery(filters?: ListApplicationsFilters) {
  const params = new URLSearchParams();
  if (filters?.status && filters.status !== "all") {
    params.set("status", filters.status);
  }
  if (filters?.search) {
    params.set("search", filters.search);
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
}

export const applicationsService = {
  list(filters?: ListApplicationsFilters, options?: ServiceRequestOptions) {
    return httpClient<Application[]>(`/applications${buildQuery(filters)}`, options);
  },

  create(data: CreateApplicationRequest, options?: ServiceRequestOptions) {
    return httpClient<Application>("/applications", {
      method: "POST",
      body: data,
      ...options,
    });
  },

  getById(applicationId: string, options?: ServiceRequestOptions) {
    return httpClient<Application>(`/applications/${applicationId}`, options);
  },

  update(
    applicationId: string,
    data: UpdateApplicationRequest,
    options?: ServiceRequestOptions,
  ) {
    return httpClient<Application>(`/applications/${applicationId}`, {
      method: "PATCH",
      body: data,
      ...options,
    });
  },

  remove(applicationId: string, options?: ServiceRequestOptions) {
    return httpClient<void>(`/applications/${applicationId}`, {
      method: "DELETE",
      ...options,
    });
  },

  listNotes(applicationId: string, options?: ServiceRequestOptions) {
    return httpClient<ApplicationNote[]>(
      `/applications/${applicationId}/notes`,
      options,
    );
  },

  createNote(
    applicationId: string,
    data: CreateApplicationNoteRequest,
    options?: ServiceRequestOptions,
  ) {
    return httpClient<ApplicationNote>(`/applications/${applicationId}/notes`, {
      method: "POST",
      body: data,
      ...options,
    });
  },

  updateNote(
    applicationId: string,
    noteId: string,
    data: UpdateApplicationNoteRequest,
    options?: ServiceRequestOptions,
  ) {
    return httpClient<ApplicationNote>(
      `/applications/${applicationId}/notes/${noteId}`,
      {
        method: "PATCH",
        body: data,
        ...options,
      },
    );
  },

  removeNote(
    applicationId: string,
    noteId: string,
    options?: ServiceRequestOptions,
  ) {
    return httpClient<void>(`/applications/${applicationId}/notes/${noteId}`, {
      method: "DELETE",
      ...options,
    });
  },

  listEvents(applicationId: string, options?: ServiceRequestOptions) {
    return httpClient<ApplicationEvent[]>(
      `/applications/${applicationId}/events`,
      options,
    );
  },

  listHistory(applicationId: string, options?: ServiceRequestOptions) {
    return httpClient<ApplicationHistoryItem[]>(
      `/applications/${applicationId}/history`,
      options,
    );
  },
};
