"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/features/profile/hooks/use-profile";
import { useSkills } from "@/features/profile/hooks/use-skills";
import { useTargetRoles } from "@/features/profile/hooks/use-target-roles";
import { useResumes } from "@/features/resumes/hooks/use-resumes";
import { useToast } from "@/shared/ui/toast";
import { ONBOARDING_STEPS } from "../types";
import type { BasicsFormData } from "../types";

export function useOnboarding() {
  const router = useRouter();
  const {
    profile,
    fetchProfile,
    updateProfile,
    loading: profileLoading,
  } = useProfile();
  const {
    skills,
    searchResults,
    fetchSkills,
    saveSkills,
    searchSkills,
    setSearchResults,
    loading: skillsLoading,
  } = useSkills();
  const {
    roles,
    fetchRoles,
    saveRoles,
    loading: rolesLoading,
  } = useTargetRoles();
  const { uploadResume, uploading } = useResumes();
  const { toast } = useToast();

  const [step, setStep] = useState(0);
  const [basicsForm, setBasicsForm] = useState<BasicsFormData>({
    fullName: "",
    headline: "",
    locationText: "",
    workModePreference: "",
  });
  const [localRoles, setLocalRoles] = useState<string[]>([]);
  const [roleInput, setRoleInput] = useState("");
  const [localSkills, setLocalSkills] = useState<{ skillName: string }[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [didSyncProfile, setDidSyncProfile] = useState(false);
  const [didSyncSkills, setDidSyncSkills] = useState(false);
  const [didSyncRoles, setDidSyncRoles] = useState(false);

  useEffect(() => {
    fetchProfile();
    fetchSkills();
    fetchRoles();
  }, [fetchProfile, fetchSkills, fetchRoles]);

  // Sync profile data during render (React 19 pattern)
  if (profile && !didSyncProfile) {
    setDidSyncProfile(true);
    setBasicsForm({
      fullName: profile.fullName || "",
      headline: profile.headline || "",
      locationText: profile.locationText || "",
      workModePreference: profile.workModePreference || "",
    });
  }

  if (skills.length > 0 && !didSyncSkills) {
    setDidSyncSkills(true);
    setLocalSkills(skills.map((s) => ({ skillName: s.skillName })));
  }

  if (roles.length > 0 && !didSyncRoles) {
    setDidSyncRoles(true);
    setLocalRoles(roles.map((r) => r.roleName));
  }

  const totalSteps = ONBOARDING_STEPS.length;
  const progress = ((step + 1) / totalSteps) * 100;
  const isLastStep = step === totalSteps - 1;
  const isFirstStep = step === 0;

  const goBack = useCallback(() => {
    if (step > 0) setStep(step - 1);
  }, [step]);

  const skip = useCallback(() => {
    if (!isLastStep) setStep(step + 1);
  }, [step, isLastStep]);

  const handleNext = useCallback(async () => {
    if (step === 0) {
      if (!basicsForm.fullName.trim()) {
        setErrors({ fullName: "Full name is required." });
        return;
      }
      setErrors({});
      await updateProfile(basicsForm);
      toast("Profile basics saved", "success");
    }
    if (step === 1) {
      if (localRoles.length > 0) {
        await saveRoles(
          localRoles.map((name, i) => ({ roleName: name, priority: i + 1 })),
        );
        toast("Target roles saved", "success");
      }
    }
    if (step === 2) {
      if (localSkills.length > 0) {
        await saveSkills(localSkills.map((s) => ({ skillName: s.skillName })));
        toast("Skills saved", "success");
      }
    }
    if (!isLastStep) {
      setStep(step + 1);
    } else {
      router.push("/dashboard");
    }
  }, [
    step,
    basicsForm,
    localRoles,
    localSkills,
    isLastStep,
    updateProfile,
    saveRoles,
    saveSkills,
    toast,
    router,
  ]);

  // --- Basics ---
  const updateBasicsField = useCallback(
    (field: keyof BasicsFormData, value: string) => {
      setBasicsForm((f) => ({ ...f, [field]: value }));
      setErrors({});
    },
    [],
  );

  // --- Target Roles ---
  const addRole = useCallback(() => {
    const trimmed = roleInput.trim();
    if (!trimmed) return;
    if (localRoles.length >= 5) {
      setErrors({ role: "Maximum 5 target roles allowed." });
      return;
    }
    if (localRoles.includes(trimmed)) {
      setErrors({ role: "Role already added." });
      return;
    }
    setLocalRoles((prev) => [...prev, trimmed]);
    setRoleInput("");
    setErrors({});
  }, [roleInput, localRoles]);

  const removeRole = useCallback((index: number) => {
    setLocalRoles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  // --- Skills ---
  const addSkill = useCallback(
    (name: string) => {
      if (
        localSkills.some(
          (s) => s.skillName.toLowerCase() === name.toLowerCase(),
        )
      )
        return;
      setLocalSkills((prev) => [...prev, { skillName: name }]);
      setSearchQuery("");
      setShowDropdown(false);
      setSearchResults([]);
    },
    [localSkills, setSearchResults],
  );

  const removeSkill = useCallback((index: number) => {
    setLocalSkills((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleSkillSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
      if (query.length >= 2) {
        searchSkills(query);
        setShowDropdown(true);
      } else {
        setShowDropdown(false);
      }
    },
    [searchSkills],
  );

  // --- Resume ---
  const handleFileSelect = useCallback(
    async (file: File) => {
      const result = await uploadResume(
        file,
        file.name.replace(/\.[^.]+$/, ""),
      );
      if (result) {
        toast("Resume uploaded!", "success");
      }
    },
    [uploadResume, toast],
  );

  return {
    // Navigation
    step,
    totalSteps,
    progress,
    isFirstStep,
    isLastStep,
    goBack,
    skip,
    handleNext,
    steps: ONBOARDING_STEPS,

    // Loading states
    loading: profileLoading || rolesLoading || skillsLoading,
    uploading,

    // Basics
    basicsForm,
    updateBasicsField,
    errors,

    // Target Roles
    localRoles,
    roleInput,
    setRoleInput,
    addRole,
    removeRole,

    // Skills
    localSkills,
    searchQuery,
    showDropdown,
    searchResults,
    addSkill,
    removeSkill,
    handleSkillSearch,

    // Resume
    handleFileSelect,
  };
}
