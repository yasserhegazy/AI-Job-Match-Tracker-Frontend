"use client";

import { Card, CardContent, Button, Input, Label, Separator } from "@/shared/ui";
import { Plus, Trash2 } from "lucide-react";
import type { ParsedEducation } from "../types";

interface ParsedEducationEditorProps {
  education: ParsedEducation[];
  onChange: (education: ParsedEducation[]) => void;
}

const emptyEducation: ParsedEducation = {
  institution_name: "",
  degree_name: "",
  field_of_study: "",
  start_date: "",
  end_date: "",
};

export function ParsedEducationEditor({
  education,
  onChange,
}: ParsedEducationEditorProps) {
  const updateEntry = (index: number, field: keyof ParsedEducation, value: string) => {
    const updated = education.map((edu, i) =>
      i === index ? { ...edu, [field]: value } : edu,
    );
    onChange(updated);
  };

  const addEntry = () => {
    onChange([...education, { ...emptyEducation }]);
  };

  const removeEntry = (index: number) => {
    onChange(education.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">Education</p>
        <span className="text-xs text-muted">
          {education.length} {education.length === 1 ? "entry" : "entries"}
        </span>
      </div>

      {education.length === 0 && (
        <p className="text-sm text-muted py-4 text-center">
          No education extracted. Add entries manually.
        </p>
      )}

      <div className="space-y-4">
        {education.map((edu, index) => (
          <Card key={index} className="p-0">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium text-muted">
                  Education #{index + 1}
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
              <div className="space-y-3">
                <div className="space-y-1">
                  <Label className="text-xs">Institution</Label>
                  <Input
                    value={edu.institution_name}
                    onChange={(e) =>
                      updateEntry(index, "institution_name", e.target.value)
                    }
                    placeholder="University or institution name"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Degree</Label>
                    <Input
                      value={edu.degree_name}
                      onChange={(e) =>
                        updateEntry(index, "degree_name", e.target.value)
                      }
                      placeholder="e.g. Bachelor of Science"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Field of Study</Label>
                    <Input
                      value={edu.field_of_study}
                      onChange={(e) =>
                        updateEntry(index, "field_of_study", e.target.value)
                      }
                      placeholder="e.g. Computer Science"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Start Date</Label>
                    <Input
                      value={edu.start_date}
                      onChange={(e) =>
                        updateEntry(index, "start_date", e.target.value)
                      }
                      placeholder="YYYY-MM"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">End Date</Label>
                    <Input
                      value={edu.end_date}
                      onChange={(e) =>
                        updateEntry(index, "end_date", e.target.value)
                      }
                      placeholder="YYYY-MM"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button variant="outline" size="sm" onClick={addEntry} type="button">
        <Plus className="h-4 w-4" />
        Add Education
      </Button>
    </div>
  );
}
