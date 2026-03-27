"use client";

import { Card, CardContent, Button, Input, Label, Textarea, Separator } from "@/shared/ui";
import { Plus, Trash2 } from "lucide-react";
import type { ParsedProject } from "../types";

interface ParsedProjectsEditorProps {
  projects: ParsedProject[];
  onChange: (projects: ParsedProject[]) => void;
}

const emptyProject: ParsedProject = {
  name: "",
  description: "",
  repo_url: "",
};

export function ParsedProjectsEditor({
  projects,
  onChange,
}: ParsedProjectsEditorProps) {
  const updateEntry = (index: number, field: keyof ParsedProject, value: string) => {
    const updated = projects.map((proj, i) =>
      i === index ? { ...proj, [field]: value } : proj,
    );
    onChange(updated);
  };

  const addEntry = () => {
    onChange([...projects, { ...emptyProject }]);
  };

  const removeEntry = (index: number) => {
    onChange(projects.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">Projects</p>
        <span className="text-xs text-muted">
          {projects.length} {projects.length === 1 ? "project" : "projects"}
        </span>
      </div>

      {projects.length === 0 && (
        <p className="text-sm text-muted py-4 text-center">
          No projects extracted. Add some manually.
        </p>
      )}

      <div className="space-y-4">
        {projects.map((proj, index) => (
          <Card key={index} className="p-0">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium text-muted">
                  Project #{index + 1}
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
                  <Label className="text-xs">Project Name</Label>
                  <Input
                    value={proj.name}
                    onChange={(e) =>
                      updateEntry(index, "name", e.target.value)
                    }
                    placeholder="Project name"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Description</Label>
                  <Textarea
                    value={proj.description}
                    onChange={(e) =>
                      updateEntry(index, "description", e.target.value)
                    }
                    placeholder="Brief project description..."
                    rows={2}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Repository URL</Label>
                  <Input
                    value={proj.repo_url}
                    onChange={(e) =>
                      updateEntry(index, "repo_url", e.target.value)
                    }
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button variant="outline" size="sm" onClick={addEntry} type="button">
        <Plus className="h-4 w-4" />
        Add Project
      </Button>
    </div>
  );
}
