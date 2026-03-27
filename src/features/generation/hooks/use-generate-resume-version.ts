"use client";

import { useState, useCallback } from "react";
import { generationService } from "../api/generation.service";
import type { GenerateResumeVersionRequest, ResumeVersionSummary } from "../types";

export function useGenerateResumeVersion() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateResumeVersion = useCallback(
    async (jobId: string, data: GenerateResumeVersionRequest) => {
      setLoading(true);
      setError(null);
      try {
        const created = await generationService.generateResumeVersion(jobId, data);
        return created;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to generate resume version",
        );
        return null as ResumeVersionSummary | null;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return { generateResumeVersion, loading, error };
}
