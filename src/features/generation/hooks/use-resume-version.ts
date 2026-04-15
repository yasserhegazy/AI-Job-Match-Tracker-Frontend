"use client";

import { useState, useCallback } from "react";
import { generationService } from "../api/generation.service";
import type {
  ResumeVersionDetail,
  ResumeVersionSection,
  UpdateResumeVersionRequest,
  UpdateResumeVersionSectionRequest,
} from "../types";

export function useResumeVersion() {
  const [resumeVersion, setResumeVersion] = useState<ResumeVersionDetail | null>(null);
  const [sections, setSections] = useState<ResumeVersionSection[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchResumeVersion = useCallback(async (versionId: string) => {
    setLoading(true);
    setError(null);
    try {
      const [version, sectionList] = await Promise.all([
        generationService.getResumeVersion(versionId),
        generationService.listSections(versionId),
      ]);
      setResumeVersion(version);
      setSections(sectionList);
      return { version, sectionList };
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load resume version");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateResumeVersion = useCallback(
    async (versionId: string, data: UpdateResumeVersionRequest) => {
      setSaving(true);
      setError(null);
      try {
        const updated = await generationService.updateResumeVersion(versionId, data);
        setResumeVersion((prev) => (prev ? { ...prev, ...updated } : updated));
        return updated;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to update resume version",
        );
        return null;
      } finally {
        setSaving(false);
      }
    },
    [],
  );

  const updateSection = useCallback(
    async (
      versionId: string,
      sectionId: string,
      data: UpdateResumeVersionSectionRequest,
    ) => {
      setSaving(true);
      setError(null);
      try {
        const updated = await generationService.updateSection(versionId, sectionId, data);
        setSections((prev) => prev.map((s) => (s.id === sectionId ? updated : s)));
        return updated;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to update section");
        return null;
      } finally {
        setSaving(false);
      }
    },
    [],
  );

  return {
    resumeVersion,
    sections,
    loading,
    saving,
    error,
    fetchResumeVersion,
    updateResumeVersion,
    updateSection,
  };
}
