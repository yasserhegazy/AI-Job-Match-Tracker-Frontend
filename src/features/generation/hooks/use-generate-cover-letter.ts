"use client";

import { useState, useCallback } from "react";
import { generationService } from "../api/generation.service";
import type { CoverLetterSummary, GenerateCoverLetterRequest } from "../types";

export function useGenerateCoverLetter() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateCoverLetter = useCallback(
    async (jobId: string, data: GenerateCoverLetterRequest) => {
      setLoading(true);
      setError(null);
      try {
        return await generationService.generateCoverLetter(jobId, data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to generate cover letter");
        return null as CoverLetterSummary | null;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return { generateCoverLetter, loading, error };
}
