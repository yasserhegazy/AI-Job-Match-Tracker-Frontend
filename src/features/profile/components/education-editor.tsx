"use client";

import { useState } from "react";
import { Button, Input, Label, Card, CardContent } from "@/shared/ui";
import { Textarea } from "@/shared/ui/textarea";
import { FormMessage } from "@/shared/ui/form-message";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import { GraduationCap, Plus, Pencil, Trash2 } from "lucide-react";
import { educationSchema, type EducationFormData } from "../schemas";
import type { Education } from "../types";
import type {
  CreateEducationRequest,
  UpdateEducationRequest,
} from "../api/profile.dto";

interface EducationEditorProps {
  education: Education[];
  loading: boolean;
  onCreate: (data: CreateEducationRequest) => Promise<unknown>;
  onUpdate: (id: string, data: UpdateEducationRequest) => Promise<unknown>;
  onDelete: (id: string) => Promise<unknown>;
}

const emptyForm: EducationFormData = {
  institutionName: "",
  degreeName: "",
  fieldOfStudy: "",
  startDate: "",
  endDate: null,
  gradeText: "",
  description: "",
};

export function EducationEditor({
  education,
  loading,
  onCreate,
  onUpdate,
  onDelete,
}: EducationEditorProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState<EducationFormData>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    field: keyof EducationFormData,
    value: string | null,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = (): EducationFormData | null => {
    const result = educationSchema.safeParse(form);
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

  const startEdit = (edu: Education) => {
    setEditingId(edu.id);
    setShowAddForm(false);
    setForm({
      institutionName: edu.institutionName,
      degreeName: edu.degreeName || "",
      fieldOfStudy: edu.fieldOfStudy || "",
      startDate: edu.startDate || "",
      endDate: edu.endDate || null,
      gradeText: edu.gradeText || "",
      description: edu.description || "",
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
            <Label>Institution *</Label>
            <Input
              value={form.institutionName}
              onChange={(e) => handleChange("institutionName", e.target.value)}
              placeholder="University or institution"
            />
            {errors.institutionName && (
              <FormMessage>{errors.institutionName}</FormMessage>
            )}
          </div>
          <div className="space-y-2">
            <Label>Degree</Label>
            <Input
              value={form.degreeName}
              onChange={(e) => handleChange("degreeName", e.target.value)}
              placeholder="e.g., BSc, MSc, PhD"
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label>Field of Study</Label>
            <Input
              value={form.fieldOfStudy}
              onChange={(e) => handleChange("fieldOfStudy", e.target.value)}
              placeholder="Computer Science"
            />
          </div>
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
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Description</Label>
          <Textarea
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Notable achievements, activities..."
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
            {isAdd ? "Add Education" : "Save Changes"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">Education</h3>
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
            Add Education
          </Button>
        )}
      </div>

      {showAddForm && renderForm(true)}

      {education.length === 0 && !showAddForm && (
        <Card>
          <CardContent className="py-8 text-center">
            <GraduationCap className="mx-auto h-8 w-8 text-muted mb-2" />
            <p className="text-sm text-muted">No education added yet.</p>
          </CardContent>
        </Card>
      )}

      {education.map((edu) =>
        editingId === edu.id ? (
          <div key={edu.id}>{renderForm(false)}</div>
        ) : (
          <Card key={edu.id} className="group">
            <CardContent className="py-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-1">
                  <p className="font-semibold text-sm">
                    {edu.degreeName
                      ? `${edu.degreeName} in ${edu.fieldOfStudy}`
                      : edu.institutionName}
                  </p>
                  <p className="text-sm text-muted">{edu.institutionName}</p>
                  {(edu.startDate || edu.endDate) && (
                    <p className="text-xs text-muted">
                      {edu.startDate} — {edu.endDate || "Present"}
                    </p>
                  )}
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => startEdit(edu)}
                    className="rounded-md p-1.5 hover:bg-surface text-muted hover:text-foreground"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(edu.id)}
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
