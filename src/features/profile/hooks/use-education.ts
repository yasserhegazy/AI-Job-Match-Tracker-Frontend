"use client";

import { useState, useCallback } from "react";
import { profileService } from "../api/profile.service";
import type { Education } from "../types";
import type {
  CreateEducationRequest,
  UpdateEducationRequest,
} from "../api/profile.dto";

export function useEducation() {
  const [education, setEducation] = useState<Education[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchEducation = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await profileService.getEducation();
      setEducation(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load education");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const createEducation = useCallback(async (data: CreateEducationRequest) => {
    setLoading(true);
    setError(null);
    try {
      const created = await profileService.createEducation(data);
      setEducation((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create education",
      );
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateEducation = useCallback(
    async (id: string, data: UpdateEducationRequest) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await profileService.updateEducation(id, data);
        setEducation((prev) => prev.map((e) => (e.id === id ? updated : e)));
        return updated;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to update education",
        );
        return null;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteEducation = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await profileService.deleteEducation(id);
      setEducation((prev) => prev.filter((e) => e.id !== id));
      return true;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete education",
      );
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    education,
    loading,
    error,
    fetchEducation,
    createEducation,
    updateEducation,
    deleteEducation,
  };
}
