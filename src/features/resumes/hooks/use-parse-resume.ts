"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { resumeService } from "../api/resumes.service";
import type { ParseRun } from "../types";

const POLL_INTERVAL = 3000;

interface UseParseResumeOptions {
  resumeId: string;
  initialStatus?: ParseRun["status"];
}

function shouldPoll(status?: ParseRun["status"]): boolean {
  return status === "pending" || status === "processing";
}

export function useParseResume({
  resumeId,
  initialStatus,
}: UseParseResumeOptions) {
  const [latestParseRun, setLatestParseRun] = useState<ParseRun | null>(null);
  const [isPolling, setIsPolling] = useState(() => shouldPoll(initialStatus));
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearPollInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Manage the polling interval
  useEffect(() => {
    if (!isPolling) return;

    const poll = async () => {
      try {
        const runs = await resumeService.getParseRuns(resumeId);
        if (runs.length > 0) {
          const latest = runs[0];
          setLatestParseRun(latest);
          if (latest.status === "completed" || latest.status === "failed") {
            clearPollInterval();
            setIsPolling(false);
          }
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to check parse status",
        );
        clearPollInterval();
        setIsPolling(false);
      }
    };

    intervalRef.current = setInterval(poll, POLL_INTERVAL);
    return clearPollInterval;
  }, [isPolling, resumeId, clearPollInterval]);

  const triggerParse = useCallback(async () => {
    setError(null);
    try {
      const run = await resumeService.triggerParse(resumeId);
      setLatestParseRun(run);
      setIsPolling(true);
      return run;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to trigger parsing",
      );
      return null;
    }
  }, [resumeId]);

  return { latestParseRun, isPolling, triggerParse, error };
}
