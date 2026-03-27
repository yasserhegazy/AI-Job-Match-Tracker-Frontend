"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { resumeService } from "../api/resumes.service";
import type {
  ParseRunDetail,
  ParsedData,
  ConfirmParsedDataResponse,
} from "../types";

export function useReviewParsedData(resumeId: string, parseRunId: string) {
  const [parseRun, setParseRun] = useState<ParseRunDetail | null>(null);
  const [editedData, setEditedData] = useState<ParsedData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isConfirming, setIsConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const originalDataRef = useRef<ParsedData | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const detail = await resumeService.getParseRunDetail(
          resumeId,
          parseRunId,
        );
        if (cancelled) return;
        setParseRun(detail);
        if (detail.parsedData) {
          const copy = structuredClone(detail.parsedData);
          setEditedData(copy);
          originalDataRef.current = structuredClone(detail.parsedData);
        }
      } catch (err) {
        if (cancelled) return;
        setError(
          err instanceof Error ? err.message : "Failed to load parsed data",
        );
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [resumeId, parseRunId]);

  const updateSection = useCallback(
    <K extends keyof ParsedData>(section: K, data: ParsedData[K]) => {
      setEditedData((prev) => {
        if (!prev) return prev;
        return { ...prev, [section]: data };
      });
    },
    [],
  );

  const resetEdits = useCallback(() => {
    if (originalDataRef.current) {
      setEditedData(structuredClone(originalDataRef.current));
    }
  }, []);

  const confirmData = useCallback(
    async (updateSummary: boolean): Promise<ConfirmParsedDataResponse | null> => {
      if (!editedData) return null;
      setIsConfirming(true);
      setError(null);
      try {
        const result = await resumeService.confirmParsedData(
          resumeId,
          parseRunId,
          { parsedData: editedData, updateSummary },
        );
        return result;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to confirm parsed data",
        );
        return null;
      } finally {
        setIsConfirming(false);
      }
    },
    [resumeId, parseRunId, editedData],
  );

  const isDirty =
    editedData !== null &&
    originalDataRef.current !== null &&
    JSON.stringify(editedData) !== JSON.stringify(originalDataRef.current);

  return {
    parseRun,
    editedData,
    isLoading,
    isConfirming,
    error,
    updateSection,
    resetEdits,
    confirmData,
    isDirty,
  };
}
