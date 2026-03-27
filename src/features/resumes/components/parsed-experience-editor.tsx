"use client";

import { Card, CardContent, Button, Input, Label, Textarea, Separator } from "@/shared/ui";
import { Plus, Trash2 } from "lucide-react";
import type { ParsedExperience } from "../types";

interface ParsedExperienceEditorProps {
  experiences: ParsedExperience[];
  onChange: (experiences: ParsedExperience[]) => void;
}

const emptyExperience: ParsedExperience = {
  company_name: "",
  title: "",
  start_date: "",
  end_date: "",
  is_current: false,
  description: "",
};

export function ParsedExperienceEditor({
  experiences,
  onChange,
}: ParsedExperienceEditorProps) {
  const updateEntry = (index: number, field: keyof ParsedExperience, value: string | boolean) => {
    const updated = experiences.map((exp, i) =>
      i === index ? { ...exp, [field]: value } : exp,
    );
    onChange(updated);
  };

  const addEntry = () => {
    onChange([...experiences, { ...emptyExperience }]);
  };

  const removeEntry = (index: number) => {
    onChange(experiences.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">Work Experience</p>
        <span className="text-xs text-muted">
          {experiences.length} {experiences.length === 1 ? "entry" : "entries"}
        </span>
      </div>

      {experiences.length === 0 && (
        <p className="text-sm text-muted py-4 text-center">
          No experience extracted. Add entries manually.
        </p>
      )}

      <div className="space-y-4">
        {experiences.map((exp, index) => (
          <Card key={index} className="p-0">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium text-muted">
                  Experience #{index + 1}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeEntry(index)}
                  className="h-7 w-7 p-0 text-muted hover:text-danger"
                  type="button"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs">Company</Label>
                  <Input
                    value={exp.company_name}
                    onChange={(e) =>
                      updateEntry(index, "company_name", e.target.value)
                    }
                    placeholder="Company name"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Title</Label>
                  <Input
                    value={exp.title}
                    onChange={(e) =>
                      updateEntry(index, "title", e.target.value)
                    }
                    placeholder="Job title"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Start Date</Label>
                  <Input
                    value={exp.start_date}
                    onChange={(e) =>
                      updateEntry(index, "start_date", e.target.value)
                    }
                    placeholder="YYYY-MM"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">End Date</Label>
                  <Input
                    value={exp.end_date}
                    onChange={(e) =>
                      updateEntry(index, "end_date", e.target.value)
                    }
                    placeholder="YYYY-MM or Present"
                    disabled={exp.is_current}
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={exp.is_current}
                  onChange={(e) =>
                    updateEntry(index, "is_current", e.target.checked)
                  }
                  className="rounded border-border"
                />
                <span className="text-sm text-foreground">
                  Currently working here
                </span>
              </label>
              <div className="space-y-1">
                <Label className="text-xs">Description</Label>
                <Textarea
                  value={exp.description}
                  onChange={(e) =>
                    updateEntry(index, "description", e.target.value)
                  }
                  placeholder="Job responsibilities and achievements..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button variant="outline" size="sm" onClick={addEntry} type="button">
        <Plus className="h-4 w-4" />
        Add Experience
      </Button>
    </div>
  );
}
