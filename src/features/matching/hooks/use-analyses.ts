"use client";

import { useCallback, useState } from "react";
import { matchingService } from "../api/matching.service";
import type {
  AnalysisSummary,
  ListAnalysesParams,
  PaginatedAnalysesResponse,
} from "../types";

function toAnalysesArray(
  response: AnalysisSummary[] | PaginatedAnalysesResponse,
): AnalysisSummary[] {
  return Array.isArray(response) ? response : response.results;
}

function toCount(
  response: AnalysisSummary[] | PaginatedAnalysesResponse,
): number | null {
  if (Array.isArray(response)) return response.length;
  return typeof response.count === "number"
    ? response.count
    : response.results.length;
}

export function useAnalyses(initialParams?: ListAnalysesParams) {
  const [analyses, setAnalyses] = useState<AnalysisSummary[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalyses = useCallback(
    async (params?: ListAnalysesParams) => {
      setLoading(true);
      setError(null);

      try {
        const data = await matchingService.listAnalyses(params ?? initialParams);
        const list = toAnalysesArray(data);
        setAnalyses(list);
        setTotal(toCount(data));
        return list;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load analyses");
        setAnalyses([]);
        setTotal(0);
        return [];
      } finally {
        setLoading(false);
      }
    },
    [initialParams],
  );

  return { analyses, total, loading, error, fetchAnalyses };
}
