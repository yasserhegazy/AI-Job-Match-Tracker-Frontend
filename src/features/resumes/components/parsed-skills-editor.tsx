"use client";

import { useState, type KeyboardEvent } from "react";
import { Input, Badge, Button } from "@/shared/ui";
import { Plus, X } from "lucide-react";
import type { ParsedSkill } from "../types";

interface ParsedSkillsEditorProps {
  skills: ParsedSkill[];
  onChange: (skills: ParsedSkill[]) => void;
}

export function ParsedSkillsEditor({
  skills,
  onChange,
}: ParsedSkillsEditorProps) {
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    const name = newSkill.trim();
    if (!name) return;
    if (skills.some((s) => s.name.toLowerCase() === name.toLowerCase())) return;
    onChange([...skills, { name }]);
    setNewSkill("");
  };

  const removeSkill = (index: number) => {
    onChange(skills.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">Skills</p>
        <span className="text-xs text-muted">{skills.length} skills found</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.length === 0 && (
          <p className="text-sm text-muted py-2">
            No skills extracted. Add some manually below.
          </p>
        )}
        {skills.map((skill, index) => (
          <Badge
            key={index}
            variant="secondary"
            className="gap-1 pr-1 text-sm"
          >
            {skill.name}
            <button
              onClick={() => removeSkill(index)}
              className="ml-1 rounded-full p-0.5 hover:bg-danger-light hover:text-danger transition-colors"
              type="button"
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
      </div>

      <div className="flex gap-2">
        <Input
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a skill..."
          className="flex-1"
        />
        <Button
          variant="secondary"
          size="sm"
          onClick={addSkill}
          disabled={!newSkill.trim()}
          type="button"
        >
          <Plus className="h-4 w-4" />
          Add
        </Button>
      </div>
    </div>
  );
}
