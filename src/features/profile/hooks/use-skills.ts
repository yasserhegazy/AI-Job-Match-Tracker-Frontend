"use client";

import { useState, useCallback } from "react";
import { profileService } from "../api/profile.service";
import type { ProfileSkill, SkillSearchResult } from "../types";

export function useSkills() {
  const [skills, setSkills] = useState<ProfileSkill[]>([]);
  const [searchResults, setSearchResults] = useState<SkillSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSkills = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await profileService.getSkills();
      setSkills(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load skills");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const saveSkills = useCallback(
    async (
      skillsData: {
        skillId?: string;
        skillName?: string;
        proficiencyLevel?: string;
      }[],
    ) => {
      setLoading(true);
      setError(null);
      try {
        const data = await profileService.setSkills({ skills: skillsData });
        setSkills(data);
        return data;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to save skills");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const searchSkills = useCallback(async (query: string) => {
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }
    setSearching(true);
    try {
      const data = await profileService.searchSkills(query, undefined, 10);
      setSearchResults(data);
    } catch {
      setSearchResults([]);
    } finally {
      setSearching(false);
    }
  }, []);

  return {
    skills,
    searchResults,
    loading,
    searching,
    error,
    fetchSkills,
    saveSkills,
    searchSkills,
    setSearchResults,
  };
}
