import { httpClient } from "@/core/api/http-client";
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
  list(filters?: ListApplicationsFilters) {
    return httpClient<Application[]>(`/applications${buildQuery(filters)}`);
  },

  create(data: CreateApplicationRequest) {
    return httpClient<Application>("/applications", {
      method: "POST",
      body: data,
    });
  },

  getById(applicationId: string) {
    return httpClient<Application>(`/applications/${applicationId}`);
  },

  update(applicationId: string, data: UpdateApplicationRequest) {
    return httpClient<Application>(`/applications/${applicationId}`, {
      method: "PATCH",
      body: data,
    });
  },

  remove(applicationId: string) {
    return httpClient<void>(`/applications/${applicationId}`, {
      method: "DELETE",
    });
  },

  listNotes(applicationId: string) {
    return httpClient<ApplicationNote[]>(`/applications/${applicationId}/notes`);
  },

  createNote(applicationId: string, data: CreateApplicationNoteRequest) {
    return httpClient<ApplicationNote>(`/applications/${applicationId}/notes`, {
      method: "POST",
      body: data,
    });
  },

  updateNote(
    applicationId: string,
    noteId: string,
    data: UpdateApplicationNoteRequest,
  ) {
    return httpClient<ApplicationNote>(
      `/applications/${applicationId}/notes/${noteId}`,
      {
        method: "PATCH",
        body: data,
      },
    );
  },

  removeNote(applicationId: string, noteId: string) {
    return httpClient<void>(`/applications/${applicationId}/notes/${noteId}`, {
      method: "DELETE",
    });
  },

  listEvents(applicationId: string) {
    return httpClient<ApplicationEvent[]>(`/applications/${applicationId}/events`);
  },

  listHistory(applicationId: string) {
    return httpClient<ApplicationHistoryItem[]>(
      `/applications/${applicationId}/history`,
    );
  },
};
