"use client";

import { useCallback, useState } from "react";
import { matchingService } from "../api/matching.service";
import type { AnalysisEvidenceItem } from "../types";

export function useAnalysisEvidence() {
  const [evidence, setEvidence] = useState<AnalysisEvidenceItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchEvidence = useCallback(async (analysisId: string) => {
    setLoading(true);
    setError(null);

    try {
      const data = await matchingService.getEvidence(analysisId);
      setEvidence(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load evidence");
      setEvidence([]);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return { evidence, loading, error, fetchEvidence };
}
