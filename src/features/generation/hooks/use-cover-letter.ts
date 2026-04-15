"use client";

import { useState, useCallback } from "react";
import { generationService } from "../api/generation.service";
import type { CoverLetterDetail, UpdateCoverLetterRequest } from "../types";

export function useCoverLetter() {
  const [coverLetter, setCoverLetter] = useState<CoverLetterDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCoverLetter = useCallback(async (letterId: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await generationService.getCoverLetter(letterId);
      setCoverLetter(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load cover letter");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCoverLetter = useCallback(
    async (letterId: string, data: UpdateCoverLetterRequest) => {
      setSaving(true);
      setError(null);
      try {
        const updated = await generationService.updateCoverLetter(letterId, data);
        setCoverLetter(updated);
        return updated;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to update cover letter");
        return null;
      } finally {
        setSaving(false);
      }
    },
    [],
  );

  return {
    coverLetter,
    loading,
    saving,
    error,
    fetchCoverLetter,
    updateCoverLetter,
  };
}
