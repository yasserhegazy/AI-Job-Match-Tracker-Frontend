"use client";

import { useCallback, useEffect, useState } from "react";
import { exportsService } from "../api/exports.service";
import type { ExportStatus } from "../types";

const POLL_INTERVAL = 3000;

interface UseExportStatusOptions {
  taskId?: string | null;
  enabled?: boolean;
}

function shouldPoll(status: ExportStatus["status"] | undefined) {
  return status === "queued" || status === "pending" || status === "processing";
}

export function useExportStatus(options: UseExportStatusOptions = {}) {
  const { taskId: initialTaskId = null, enabled = true } = options;
  const [taskId, setTaskId] = useState<string | null>(initialTaskId);
  const [status, setStatus] = useState<ExportStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPolling, setIsPolling] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStatus = useCallback(async () => {
    if (!taskId) return null;

    setLoading(true);
    setError(null);
    try {
      const response = await exportsService.getExportStatus(taskId);
      setStatus(response);
      return response;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch export status");
      return null;
    } finally {
      setLoading(false);
    }
  }, [taskId]);

  useEffect(() => {
    if (!enabled || !taskId) {
      setIsPolling(false);
      return;
    }

    let intervalId: ReturnType<typeof setInterval> | null = null;
    let cancelled = false;

    const poll = async () => {
      const latest = await fetchStatus();

      if (cancelled || !latest) {
        if (intervalId) clearInterval(intervalId);
        setIsPolling(false);
        return;
      }

      if (!shouldPoll(latest.status)) {
        if (intervalId) clearInterval(intervalId);
        setIsPolling(false);
      }
    };

    setIsPolling(true);
    void poll();
    intervalId = setInterval(poll, POLL_INTERVAL);

    return () => {
      cancelled = true;
      if (intervalId) clearInterval(intervalId);
      setIsPolling(false);
    };
  }, [enabled, fetchStatus, taskId]);

  return {
    taskId,
    status,
    loading,
    isPolling,
    error,
    setTaskId,
    refresh: fetchStatus,
  };
}
