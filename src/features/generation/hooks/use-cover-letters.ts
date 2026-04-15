"use client";

import { useState, useCallback } from "react";
import { generationService } from "../api/generation.service";
import type { CoverLetterSummary } from "../types";

export function useCoverLetters() {
  const [coverLetters, setCoverLetters] = useState<CoverLetterSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCoverLetters = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await generationService.listCoverLetters();
      setCoverLetters(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load cover letters");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteCoverLetter = useCallback(async (letterId: string) => {
    setDeleting(true);
    setError(null);
    try {
      await generationService.deleteCoverLetter(letterId);
      setCoverLetters((prev) => prev.filter((item) => item.id !== letterId));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete cover letter");
      return false;
    } finally {
      setDeleting(false);
    }
  }, []);

  return {
    coverLetters,
    loading,
    deleting,
    error,
    fetchCoverLetters,
    deleteCoverLetter,
    setCoverLetters,
  };
}
