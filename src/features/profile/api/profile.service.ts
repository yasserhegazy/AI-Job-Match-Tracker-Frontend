import { httpClient } from "@/core/api/http-client";
import type {
  Profile,
  TargetRole,
  ProfileSkill,
  SkillSearchResult,
  Experience,
  Education,
  Project,
} from "../types";
import type {
  UpdateProfileRequest,
  SetTargetRolesRequest,
  SetSkillsRequest,
  CreateExperienceRequest,
  UpdateExperienceRequest,
  CreateEducationRequest,
  UpdateEducationRequest,
  CreateProjectRequest,
  UpdateProjectRequest,
} from "./profile.dto";

export const profileService = {
  // Profile basics
  getProfile() {
    return httpClient<Profile>("/profiles/me");
  },

  updateProfile(data: UpdateProfileRequest) {
    return httpClient<Profile>("/profiles/me", { method: "PATCH", body: data });
  },

  // Target roles
  getTargetRoles() {
    return httpClient<TargetRole[]>("/profiles/me/target-roles");
  },

  setTargetRoles(data: SetTargetRolesRequest) {
    return httpClient<TargetRole[]>("/profiles/me/target-roles", {
      method: "PUT",
      body: data,
    });
  },

  // Skills
  getSkills() {
    return httpClient<ProfileSkill[]>("/profiles/me/skills");
  },

  setSkills(data: SetSkillsRequest) {
    return httpClient<ProfileSkill[]>("/profiles/me/skills", {
      method: "PUT",
      body: data,
    });
  },

  searchSkills(query: string, category?: string, limit?: number) {
    const params = new URLSearchParams();
    if (query) params.set("search", query);
    if (category) params.set("category", category);
    if (limit) params.set("limit", String(limit));
    return httpClient<SkillSearchResult[]>(`/skills?${params.toString()}`);
  },

  // Experiences
  getExperiences() {
    return httpClient<Experience[]>("/profiles/me/experiences");
  },

  createExperience(data: CreateExperienceRequest) {
    return httpClient<Experience>("/profiles/me/experiences", {
      method: "POST",
      body: data,
    });
  },

  updateExperience(id: string, data: UpdateExperienceRequest) {
    return httpClient<Experience>(`/profiles/me/experiences/${id}`, {
      method: "PATCH",
      body: data,
    });
  },

  deleteExperience(id: string) {
    return httpClient<void>(`/profiles/me/experiences/${id}`, {
      method: "DELETE",
    });
  },

  // Education
  getEducation() {
    return httpClient<Education[]>("/profiles/me/education");
  },

  createEducation(data: CreateEducationRequest) {
    return httpClient<Education>("/profiles/me/education", {
      method: "POST",
      body: data,
    });
  },

  updateEducation(id: string, data: UpdateEducationRequest) {
    return httpClient<Education>(`/profiles/me/education/${id}`, {
      method: "PATCH",
      body: data,
    });
  },

  deleteEducation(id: string) {
    return httpClient<void>(`/profiles/me/education/${id}`, {
      method: "DELETE",
    });
  },

  // Projects
  getProjects() {
    return httpClient<Project[]>("/profiles/me/projects");
  },

  createProject(data: CreateProjectRequest) {
    return httpClient<Project>("/profiles/me/projects", {
      method: "POST",
      body: data,
    });
  },

  updateProject(id: string, data: UpdateProjectRequest) {
    return httpClient<Project>(`/profiles/me/projects/${id}`, {
      method: "PATCH",
      body: data,
    });
  },

  deleteProject(id: string) {
    return httpClient<void>(`/profiles/me/projects/${id}`, {
      method: "DELETE",
    });
  },
};
