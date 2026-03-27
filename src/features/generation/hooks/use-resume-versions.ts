"use client";

import { useState, useCallback } from "react";
import { generationService } from "../api/generation.service";
import type { ResumeVersionSummary } from "../types";

export function useResumeVersions() {
  const [resumeVersions, setResumeVersions] = useState<ResumeVersionSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchResumeVersions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await generationService.listResumeVersions();
      setResumeVersions(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load resume versions");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return { resumeVersions, loading, error, fetchResumeVersions, setResumeVersions };
}
