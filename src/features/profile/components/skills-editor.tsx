"use client";

import { useState, useRef, useCallback } from "react";
import {
  Button,
  Input,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/ui";
import { Select } from "@/shared/ui/select";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import { X, Search } from "lucide-react";
import type { ProfileSkill, SkillSearchResult } from "../types";

const proficiencyOptions = [
  { label: "Beginner", value: "beginner" },
  { label: "Intermediate", value: "intermediate" },
  { label: "Advanced", value: "advanced" },
  { label: "Expert", value: "expert" },
];

interface SkillsEditorProps {
  skills: ProfileSkill[];
  loading: boolean;
  searching: boolean;
  searchResults: SkillSearchResult[];
  onSearch: (query: string) => void;
  onSave: (
    skills: {
      skillId?: string;
      skillName?: string;
      proficiencyLevel?: string;
    }[],
  ) => Promise<unknown>;
  onClearSearch: () => void;
}

export function SkillsEditor({
  skills,
  loading,
  searching,
  searchResults,
  onSearch,
  onSave,
  onClearSearch,
}: SkillsEditorProps) {
  const [localSkills, setLocalSkills] = useState<
    { skillId?: string; skillName: string; proficiencyLevel: string }[]
  >(
    skills.map((s) => ({
      skillId: s.skillId,
      skillName: s.skillName,
      proficiencyLevel: s.proficiencyLevel || "intermediate",
    })),
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [dirty, setDirty] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchQuery(value);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        onSearch(value);
        if (value.length >= 2) setShowDropdown(true);
      }, 300);
    },
    [onSearch],
  );

  const addSkill = (skill: { id?: string; displayName: string }) => {
    if (
      localSkills.some(
        (s) => s.skillName.toLowerCase() === skill.displayName.toLowerCase(),
      )
    )
      return;
    setLocalSkills((prev) => [
      ...prev,
      {
        skillId: skill.id,
        skillName: skill.displayName,
        proficiencyLevel: "intermediate",
      },
    ]);
    setSearchQuery("");
    setShowDropdown(false);
    onClearSearch();
    setDirty(true);
  };

  const addCustomSkill = () => {
    const name = searchQuery.trim();
    if (
      !name ||
      localSkills.some((s) => s.skillName.toLowerCase() === name.toLowerCase())
    )
      return;
    setLocalSkills((prev) => [
      ...prev,
      { skillName: name, proficiencyLevel: "intermediate" },
    ]);
    setSearchQuery("");
    setShowDropdown(false);
    onClearSearch();
    setDirty(true);
  };

  const removeSkill = (index: number) => {
    setLocalSkills((prev) => prev.filter((_, i) => i !== index));
    setDirty(true);
  };

  const updateProficiency = (index: number, level: string) => {
    setLocalSkills((prev) =>
      prev.map((s, i) => (i === index ? { ...s, proficiencyLevel: level } : s)),
    );
    setDirty(true);
  };

  const handleSave = async () => {
    await onSave(
      localSkills.map((s) => ({
        skillId: s.skillId,
        skillName: s.skillId ? undefined : s.skillName,
        proficiencyLevel: s.proficiencyLevel,
      })),
    );
    setDirty(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Skills</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          className="relative"
          ref={dropdownRef}
          onBlur={(e) => {
            if (!dropdownRef.current?.contains(e.relatedTarget as Node)) {
              setShowDropdown(false);
            }
          }}
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              onFocus={() => searchQuery.length >= 2 && setShowDropdown(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (searchResults.length > 0) {
                    addSkill({
                      id: searchResults[0].id,
                      displayName: searchResults[0].displayName,
                    });
                  } else if (searchQuery.trim()) {
                    addCustomSkill();
                  }
                }
              }}
              placeholder="Search skills..."
              className="pl-9"
            />
            {searching && (
              <LoadingSpinner className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4" />
            )}
          </div>

          {showDropdown &&
            (searchResults.length > 0 || searchQuery.length >= 2) && (
              <div className="absolute z-10 mt-1 w-full rounded-lg border border-border bg-background shadow-lg max-h-48 overflow-y-auto">
                {searchResults.map((skill) => (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() =>
                      addSkill({ id: skill.id, displayName: skill.displayName })
                    }
                    className="w-full px-3 py-2 text-left text-sm hover:bg-surface transition-colors flex items-center justify-between"
                  >
                    <span>{skill.displayName}</span>
                    <span className="text-xs text-muted">{skill.category}</span>
                  </button>
                ))}
                {searchResults.length === 0 && searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={addCustomSkill}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-surface transition-colors text-primary"
                  >
                    + Add &quot;{searchQuery.trim()}&quot; as custom skill
                  </button>
                )}
              </div>
            )}
        </div>

        <div className="flex flex-wrap gap-2">
          {localSkills.map((skill, i) => (
            <div
              key={i}
              className="flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2 py-1"
            >
              <span className="text-sm font-medium">{skill.skillName}</span>
              <Select
                value={skill.proficiencyLevel}
                onChange={(e) => updateProficiency(i, e.target.value)}
                className="h-6 text-xs border-0 bg-transparent px-1 py-0 w-auto min-w-[90px]"
              >
                {proficiencyOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </Select>
              <button
                type="button"
                onClick={() => removeSkill(i)}
                className="rounded-full p-0.5 hover:bg-foreground/10"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>

        {localSkills.length === 0 && (
          <p className="text-sm text-muted text-center py-4">
            No skills added yet. Search and add your technical skills above.
          </p>
        )}

        {dirty && (
          <div className="flex justify-end">
            <Button
              type="button"
              onClick={handleSave}
              disabled={loading}
              size="sm"
            >
              {loading ? <LoadingSpinner className="mr-2 h-4 w-4" /> : null}
              Save Skills
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
