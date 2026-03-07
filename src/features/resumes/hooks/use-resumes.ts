"use client";

import { useState, useCallback } from "react";
import { resumeService } from "../api/resumes.service";
import type { Resume } from "../types";

export function useResumes() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchResumes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await resumeService.list();
      setResumes(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load resumes");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadResume = useCallback(async (file: File, title?: string) => {
    setUploading(true);
    setError(null);
    try {
      const created = await resumeService.upload(file, title);
      setResumes((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload resume");
      return null;
    } finally {
      setUploading(false);
    }
  }, []);

  const setDefault = useCallback(async (id: string) => {
    setError(null);
    try {
      await resumeService.setDefault(id);
      setResumes((prev) => prev.map((r) => ({ ...r, isDefault: r.id === id })));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to set default");
      return false;
    }
  }, []);

  const archiveResume = useCallback(async (id: string) => {
    setError(null);
    try {
      await resumeService.archive(id);
      setResumes((prev) => prev.filter((r) => r.id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to archive resume");
      return false;
    }
  }, []);

  return {
    resumes,
    loading,
    uploading,
    error,
    fetchResumes,
    uploadResume,
    setDefault,
    archiveResume,
  };
}
