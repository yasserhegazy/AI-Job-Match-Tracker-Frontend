"use client";

import { useState, useCallback } from "react";
import { profileService } from "../api/profile.service";
import type { Experience } from "../types";
import type {
  CreateExperienceRequest,
  UpdateExperienceRequest,
} from "../api/profile.dto";

export function useExperiences() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchExperiences = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await profileService.getExperiences();
      setExperiences(data);
      return data;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load experiences",
      );
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const createExperience = useCallback(
    async (data: CreateExperienceRequest) => {
      setLoading(true);
      setError(null);
      try {
        const created = await profileService.createExperience(data);
        setExperiences((prev) => [created, ...prev]);
        return created;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to create experience",
        );
        return null;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const updateExperience = useCallback(
    async (id: string, data: UpdateExperienceRequest) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await profileService.updateExperience(id, data);
        setExperiences((prev) => prev.map((e) => (e.id === id ? updated : e)));
        return updated;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to update experience",
        );
        return null;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteExperience = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await profileService.deleteExperience(id);
      setExperiences((prev) => prev.filter((e) => e.id !== id));
      return true;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete experience",
      );
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    experiences,
    loading,
    error,
    fetchExperiences,
    createExperience,
    updateExperience,
    deleteExperience,
  };
}
