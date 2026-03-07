"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Input,
} from "@/shared/ui";
import type { SkillSearchResult } from "@/features/profile/types";

interface SkillsStepProps {
  skills: { skillName: string }[];
  searchQuery: string;
  showDropdown: boolean;
  searchResults: SkillSearchResult[];
  onSearchChange: (query: string) => void;
  onAddSkill: (name: string) => void;
  onRemoveSkill: (index: number) => void;
}

export function SkillsStep({
  skills,
  searchQuery,
  showDropdown,
  searchResults,
  onSearchChange,
  onAddSkill,
  onRemoveSkill,
}: SkillsStepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Add your skills</CardTitle>
        <CardDescription>
          Search and add your top technical skills.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <Input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && searchQuery.trim()) {
                e.preventDefault();
                onAddSkill(searchQuery.trim());
              }
            }}
            placeholder="Search skills..."
          />
          {showDropdown &&
            (searchResults.length > 0 || searchQuery.length >= 2) && (
              <div className="absolute z-10 mt-1 w-full rounded-lg border border-border bg-background shadow-lg max-h-40 overflow-y-auto">
                {searchResults.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onAddSkill(s.displayName)}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-surface"
                  >
                    {s.displayName}
                  </button>
                ))}
                {searchResults.length === 0 && searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => onAddSkill(searchQuery.trim())}
                    className="w-full px-3 py-2 text-left text-sm text-primary hover:bg-surface"
                  >
                    + Add &quot;{searchQuery.trim()}&quot;
                  </button>
                )}
              </div>
            )}
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((s, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
            >
              {s.skillName}
              <button
                type="button"
                onClick={() => onRemoveSkill(i)}
                className="hover:text-red-500"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        {skills.length === 0 && (
          <p className="text-sm text-muted text-center py-4">
            Start typing to search and add skills.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
