"use client";

import { useEffect, useMemo } from "react";
import { useProfile } from "@/features/profile";
import { useResumes } from "@/features/resumes";

export interface ChecklistItem {
  label: string;
  done: boolean;
}

export interface NextStepInfo {
  label: string;
  href: string;
}

export function useDashboardData() {
  const { profile, loading: profileLoading, fetchProfile } = useProfile();
  const {
    resumes,
    loading: resumesLoading,
    fetchResumes,
    setDefault,
    archiveResume,
  } = useResumes();

  useEffect(() => {
    fetchProfile();
    fetchResumes();
  }, [fetchProfile, fetchResumes]);

  const completion = profile?.completionStatus;
  const completionPct = completion?.percentage ?? 0;

  const checklist: ChecklistItem[] = useMemo(
    () => [
      { label: "Basic information", done: completion?.hasBasics ?? false },
      { label: "Skills added", done: completion?.hasSkills ?? false },
      { label: "Experience added", done: completion?.hasExperience ?? false },
      { label: "Education added", done: completion?.hasEducation ?? false },
      { label: "Resume uploaded", done: completion?.hasResume ?? false },
    ],
    [completion],
  );

  const completedSteps = checklist.filter((c) => c.done).length;

  const nextStep: NextStepInfo = useMemo(() => {
    const pending = checklist.find((c) => !c.done);
    if (!pending) return { label: "All done!", href: "/dashboard/profile" };
    return {
      label: pending.label,
      href:
        pending.label === "Resume uploaded"
          ? "/dashboard/resumes"
          : "/dashboard/profile",
    };
  }, [checklist]);

  return {
    profile,
    profileLoading,
    resumes,
    resumesLoading,
    completionPct,
    checklist,
    completedSteps,
    nextStep,
    setDefault,
    archiveResume,
  };
}
