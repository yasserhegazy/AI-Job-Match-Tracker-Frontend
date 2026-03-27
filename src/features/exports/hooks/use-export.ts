"use client";

import { useCallback, useState } from "react";
import { exportsService } from "../api/exports.service";
import type { ExportDownloadInput, ExportRequestPayload, ExportStatus } from "../types";

function saveBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

export function useExport() {
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [status, setStatus] = useState<ExportStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  const requestExport = useCallback(async (payload: ExportRequestPayload) => {
    setLoading(true);
    setError(null);
    try {
      const response = await exportsService.requestExport(payload);
      return response.taskId;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to request export");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const getExportStatus = useCallback(async (taskId: string) => {
    setError(null);
    try {
      const result = await exportsService.getExportStatus(taskId);
      setStatus(result);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch export status");
      return null;
    }
  }, []);

  const downloadExport = useCallback(async (input: ExportDownloadInput, fileName: string) => {
    setDownloading(true);
    setError(null);
    try {
      const blob = await exportsService.downloadExport(input);
      saveBlob(blob, fileName);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to download export");
      return false;
    } finally {
      setDownloading(false);
    }
  }, []);

  return {
    loading,
    downloading,
    status,
    error,
    requestExport,
    getExportStatus,
    downloadExport,
  };
}
