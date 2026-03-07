"use client";

import { useState } from "react";
import { Button, Input, Label, Card, CardContent } from "@/shared/ui";
import { Textarea } from "@/shared/ui/textarea";
import { FormMessage } from "@/shared/ui/form-message";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import { Briefcase, Plus, Pencil, Trash2 } from "lucide-react";
import { experienceSchema, type ExperienceFormData } from "../schemas";
import type { Experience } from "../types";
import type {
  CreateExperienceRequest,
  UpdateExperienceRequest,
} from "../api/profile.dto";

interface ExperienceEditorProps {
  experiences: Experience[];
  loading: boolean;
  onCreate: (data: CreateExperienceRequest) => Promise<unknown>;
  onUpdate: (id: string, data: UpdateExperienceRequest) => Promise<unknown>;
  onDelete: (id: string) => Promise<unknown>;
}

const emptyForm: ExperienceFormData = {
  companyName: "",
  title: "",
  employmentType: "",
  locationText: "",
  startDate: "",
  endDate: null,
  isCurrent: false,
  description: "",
};

export function ExperienceEditor({
  experiences,
  loading,
  onCreate,
  onUpdate,
  onDelete,
}: ExperienceEditorProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState<ExperienceFormData>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    field: keyof ExperienceFormData,
    value: string | boolean | null,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = (): ExperienceFormData | null => {
    const result = experienceSchema.safeParse(form);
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
    setErrors({});
  };

  const handleUpdate = async () => {
    if (!editingId) return;
    const data = validate();
    if (!data) return;
    await onUpdate(editingId, data);
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
  };

  const startEdit = (exp: Experience) => {
    setEditingId(exp.id);
    setShowAddForm(false);
    setForm({
      companyName: exp.companyName,
      title: exp.title,
      employmentType: exp.employmentType || "",
      locationText: exp.locationText || "",
      startDate: exp.startDate || "",
      endDate: exp.endDate || null,
      isCurrent: exp.isCurrent,
      description: exp.description || "",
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
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Company *</Label>
            <Input
              value={form.companyName}
              onChange={(e) => handleChange("companyName", e.target.value)}
              placeholder="Company name"
            />
            {errors.companyName && (
              <FormMessage>{errors.companyName}</FormMessage>
            )}
          </div>
          <div className="space-y-2">
            <Label>Title *</Label>
            <Input
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="Job title"
            />
            {errors.title && <FormMessage>{errors.title}</FormMessage>}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label>Start Date</Label>
            <Input
              type="date"
              value={form.startDate}
              onChange={(e) => handleChange("startDate", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>End Date</Label>
            <Input
              type="date"
              value={form.endDate || ""}
              onChange={(e) => handleChange("endDate", e.target.value || null)}
              disabled={form.isCurrent}
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={form.isCurrent}
                onChange={(e) => {
                  handleChange("isCurrent", e.target.checked);
                  if (e.target.checked) handleChange("endDate", null);
                }}
                className="rounded"
              />
              Currently working here
            </label>
          </div>
        </div>
        <div className="space-y-2">
          <Label>Description</Label>
          <Textarea
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Describe your responsibilities and achievements..."
            rows={3}
          />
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
            {isAdd ? "Add Experience" : "Save Changes"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">Experience</h3>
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
            Add Experience
          </Button>
        )}
      </div>

      {showAddForm && renderForm(true)}

      {experiences.length === 0 && !showAddForm && (
        <Card>
          <CardContent className="py-8 text-center">
            <Briefcase className="mx-auto h-8 w-8 text-muted mb-2" />
            <p className="text-sm text-muted">No experiences added yet.</p>
          </CardContent>
        </Card>
      )}

      {experiences.map((exp) =>
        editingId === exp.id ? (
          <div key={exp.id}>{renderForm(false)}</div>
        ) : (
          <Card key={exp.id} className="group">
            <CardContent className="py-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm">{exp.title}</p>
                    {exp.isCurrent && (
                      <span className="text-xs bg-primary/10 text-primary rounded-full px-2 py-0.5">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted">{exp.companyName}</p>
                  {(exp.startDate || exp.endDate) && (
                    <p className="text-xs text-muted">
                      {exp.startDate} —{" "}
                      {exp.isCurrent ? "Present" : exp.endDate || ""}
                    </p>
                  )}
                  {exp.description && (
                    <p className="text-sm text-muted mt-2 line-clamp-2">
                      {exp.description}
                    </p>
                  )}
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => startEdit(exp)}
                    className="rounded-md p-1.5 hover:bg-surface text-muted hover:text-foreground"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(exp.id)}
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
  );
}
