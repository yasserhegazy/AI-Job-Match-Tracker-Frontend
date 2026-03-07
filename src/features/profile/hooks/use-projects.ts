"use client";

import { useState, useCallback } from "react";
import { profileService } from "../api/profile.service";
import type { Project } from "../types";
import type {
  CreateProjectRequest,
  UpdateProjectRequest,
} from "../api/profile.dto";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await profileService.getProjects();
      setProjects(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load projects");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const createProject = useCallback(async (data: CreateProjectRequest) => {
    setLoading(true);
    setError(null);
    try {
      const created = await profileService.createProject(data);
      setProjects((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create project");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProject = useCallback(
    async (id: string, data: UpdateProjectRequest) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await profileService.updateProject(id, data);
        setProjects((prev) => prev.map((p) => (p.id === id ? updated : p)));
        return updated;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to update project",
        );
        return null;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteProject = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await profileService.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete project");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    projects,
    loading,
    error,
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
  };
}
