"use client";

import { useState, type FormEvent } from "react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Textarea,
} from "@/shared/ui";
import { FormMessage } from "@/shared/ui/form-message";
import { createJobSchema, type CreateJobFormData } from "../schemas";
import type { CreateJobRequest } from "../api/jobs.dto";
import { useCreateJob } from "../hooks/use-create-job";
import type { JobCreateResult } from "../types";

interface CreateJobFormProps {
  onCreated?: (result: JobCreateResult) => void;
}

export function CreateJobForm({ onCreated }: CreateJobFormProps) {
  const { createJob, loading, error } = useCreateJob();
  const [form, setForm] = useState<CreateJobFormData>({
    title: "",
    sourceType: "text",
    sourceUrl: "",
    rawText: "",
  });
  const [fieldError, setFieldError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validated = createJobSchema.safeParse(form);
    if (!validated.success) {
      setFieldError(validated.error.issues[0]?.message ?? "Please fix form errors");
      return;
    }

    setFieldError(null);

    const payload: CreateJobRequest = {
      title: validated.data.title?.trim() || undefined,
      sourceType: validated.data.sourceType,
      sourceUrl:
        validated.data.sourceType === "url"
          ? validated.data.sourceUrl.trim() || undefined
          : undefined,
      rawText:
        validated.data.sourceType === "text"
          ? validated.data.rawText.trim() || undefined
          : undefined,
    };

    const result = await createJob(payload);
    if (!result) return;

    onCreated?.(result);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create job posting</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium">Job title (optional)</label>
            <Input
              placeholder="e.g. Senior Frontend Engineer"
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Source type</label>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant={form.sourceType === "text" ? "default" : "outline"}
                size="sm"
                onClick={() => setForm((prev) => ({ ...prev, sourceType: "text" }))}
              >
                Text
              </Button>
              <Button
                type="button"
                variant={form.sourceType === "url" ? "default" : "outline"}
                size="sm"
                onClick={() => setForm((prev) => ({ ...prev, sourceType: "url" }))}
              >
                URL
              </Button>
            </div>
          </div>

          {form.sourceType === "url" ? (
            <div className="space-y-2">
              <label className="text-sm font-medium">Job URL</label>
              <Input
                type="url"
                placeholder="https://company.com/jobs/123"
                value={form.sourceUrl}
                onChange={(e) => setForm((prev) => ({ ...prev, sourceUrl: e.target.value }))}
              />
            </div>
          ) : (
            <div className="space-y-2">
              <label className="text-sm font-medium">Job description</label>
              <Textarea
                placeholder="Paste full job posting text..."
                rows={12}
                value={form.rawText}
                onChange={(e) => setForm((prev) => ({ ...prev, rawText: e.target.value }))}
              />
            </div>
          )}

          {(fieldError || error) && (
            <FormMessage variant="error">{fieldError || error}</FormMessage>
          )}

          <Button type="submit" loading={loading}>
            Create job
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
