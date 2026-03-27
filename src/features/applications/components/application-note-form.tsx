"use client";

import { useState } from "react";
import { Button, Textarea } from "@/shared/ui";
import { FormMessage } from "@/shared/ui/form-message";
import { createApplicationNoteSchema } from "../schemas";

interface ApplicationNoteFormProps {
  initialValue?: string;
  submitLabel?: string;
  onSubmit: (content: string) => Promise<void> | void;
  submitting?: boolean;
  onCancel?: () => void;
}

export function ApplicationNoteForm({
  initialValue = "",
  submitLabel = "Add note",
  onSubmit,
  submitting,
  onCancel,
}: ApplicationNoteFormProps) {
  const [content, setContent] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = createApplicationNoteSchema.safeParse({ content });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid note");
      return;
    }

    setError(null);
    await onSubmit(parsed.data.content);
    if (!initialValue) setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
        rows={4}
        placeholder="Add context, prep notes, or follow-ups"
        disabled={submitting}
      />
      {error ? <FormMessage>{error}</FormMessage> : null}
      <div className="flex items-center gap-2">
        <Button type="submit" size="sm" loading={submitting}>
          {submitLabel}
        </Button>
        {onCancel ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={submitting}
            onClick={onCancel}
          >
            Cancel
          </Button>
        ) : null}
      </div>
    </form>
  );
}
