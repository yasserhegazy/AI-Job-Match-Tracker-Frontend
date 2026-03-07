"use client";

import { useState } from "react";
import { Button, Input, Label, Card, CardContent } from "@/shared/ui";
import { Textarea } from "@/shared/ui/textarea";
import { FormMessage } from "@/shared/ui/form-message";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import { FolderOpen, Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { projectSchema, type ProjectFormData } from "../schemas";
import type { Project } from "../types";
import type {
  CreateProjectRequest,
  UpdateProjectRequest,
} from "../api/profile.dto";

interface ProjectsEditorProps {
  projects: Project[];
  loading: boolean;
  onCreate: (data: CreateProjectRequest) => Promise<unknown>;
  onUpdate: (id: string, data: UpdateProjectRequest) => Promise<unknown>;
  onDelete: (id: string) => Promise<unknown>;
}

const emptyForm: ProjectFormData = {
  name: "",
  description: "",
  repoUrl: "",
  demoUrl: "",
  startDate: "",
  endDate: null,
};

export function ProjectsEditor({
  projects,
  loading,
  onCreate,
  onUpdate,
  onDelete,
}: ProjectsEditorProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState<ProjectFormData>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: keyof ProjectFormData, value: string | null) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = (): ProjectFormData | null => {
    const result = projectSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0]);
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return null;
    }
    return result.data;
  };

  const handleAdd = async () => {
    const data = validate();
    if (!data) return;
    await onCreate(data);
    setForm(emptyForm);
    setShowAddForm(false);
  };

  const handleUpdate = async () => {
    if (!editingId) return;
    const data = validate();
    if (!data) return;
    await onUpdate(editingId, data);
    setEditingId(null);
    setForm(emptyForm);
  };

  const startEdit = (proj: Project) => {
    setEditingId(proj.id);
    setShowAddForm(false);
    setForm({
      name: proj.name,
      description: proj.description || "",
      repoUrl: proj.repoUrl || "",
      demoUrl: proj.demoUrl || "",
      startDate: proj.startDate || "",
      endDate: proj.endDate || null,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setShowAddForm(false);
    setForm(emptyForm);
    setErrors({});
  };

  const renderForm = (isAdd: boolean) => (
    <Card className="border-primary/30">
      <CardContent className="pt-6 space-y-4">
        <div className="space-y-2">
          <Label>Project Name *</Label>
          <Input
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Project name"
          />
          {errors.name && <FormMessage>{errors.name}</FormMessage>}
        </div>
        <div className="space-y-2">
          <Label>Description</Label>
          <Textarea
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="What does this project do?"
            rows={3}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Repository URL</Label>
            <Input
              value={form.repoUrl}
              onChange={(e) => handleChange("repoUrl", e.target.value)}
              placeholder="https://github.com/..."
            />
            {errors.repoUrl && <FormMessage>{errors.repoUrl}</FormMessage>}
          </div>
          <div className="space-y-2">
            <Label>Demo URL</Label>
            <Input
              value={form.demoUrl}
              onChange={(e) => handleChange("demoUrl", e.target.value)}
              placeholder="https://..."
            />
            {errors.demoUrl && <FormMessage>{errors.demoUrl}</FormMessage>}
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={cancelEdit}
          >
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={isAdd ? handleAdd : handleUpdate}
            disabled={loading}
          >
            {loading ? <LoadingSpinner className="mr-2 h-4 w-4" /> : null}
            {isAdd ? "Add Project" : "Save Changes"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">Projects</h3>
        {!showAddForm && !editingId && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setShowAddForm(true);
              setForm(emptyForm);
            }}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Project
          </Button>
        )}
      </div>

      {showAddForm && renderForm(true)}

      {projects.length === 0 && !showAddForm && (
        <Card>
          <CardContent className="py-8 text-center">
            <FolderOpen className="mx-auto h-8 w-8 text-muted mb-2" />
            <p className="text-sm text-muted">No projects added yet.</p>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((proj) =>
          editingId === proj.id ? (
            <div key={proj.id} className="sm:col-span-2">
              {renderForm(false)}
            </div>
          ) : (
            <Card key={proj.id} className="group">
              <CardContent className="py-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-1">
                    <p className="font-semibold text-sm">{proj.name}</p>
                    {proj.description && (
                      <p className="text-sm text-muted line-clamp-2">
                        {proj.description}
                      </p>
                    )}
                    <div className="flex gap-3 pt-1">
                      {proj.repoUrl && (
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                        >
                          <ExternalLink className="h-3 w-3" /> Repo
                        </a>
                      )}
                      {proj.demoUrl && (
                        <a
                          href={proj.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                        >
                          <ExternalLink className="h-3 w-3" /> Demo
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => startEdit(proj)}
                      className="rounded-md p-1.5 hover:bg-surface text-muted hover:text-foreground"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(proj.id)}
                      className="rounded-md p-1.5 hover:bg-surface text-muted hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ),
        )}
      </div>
    </div>
  );
}
