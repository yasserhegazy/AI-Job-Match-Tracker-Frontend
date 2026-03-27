"use client";

import { useCallback, useState } from "react";
import { applicationsService } from "../api/applications.service";
import {
  createApplicationNoteSchema,
  updateApplicationNoteSchema,
} from "../schemas";
import type { ApplicationNote } from "../types";

export function useApplicationNotes(defaultApplicationId?: string) {
  const [notes, setNotes] = useState<ApplicationNote[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNotes = useCallback(
    async (applicationId?: string) => {
      const targetApplicationId = applicationId ?? defaultApplicationId;
      if (!targetApplicationId) {
        setError("Application ID is required");
        return [];
      }

      setLoading(true);
      setError(null);
      try {
        const data = await applicationsService.listNotes(targetApplicationId);
        setNotes(data);
        return data;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load notes");
        return [];
      } finally {
        setLoading(false);
      }
    },
    [defaultApplicationId],
  );

  const addNote = useCallback(
    async (content: string, applicationId?: string) => {
      const targetApplicationId = applicationId ?? defaultApplicationId;
      if (!targetApplicationId) {
        setError("Application ID is required");
        return null;
      }

      const parsed = createApplicationNoteSchema.safeParse({ content });
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message ?? "Invalid note");
        return null;
      }

      setSaving(true);
      setError(null);
      try {
        const created = await applicationsService.createNote(targetApplicationId, {
          content: parsed.data.content,
        });
        setNotes((prev) => [created, ...prev]);
        return created;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to add note");
        return null;
      } finally {
        setSaving(false);
      }
    },
    [defaultApplicationId],
  );

  const editNote = useCallback(
    async (noteId: string, content: string, applicationId?: string) => {
      const targetApplicationId = applicationId ?? defaultApplicationId;
      if (!targetApplicationId) {
        setError("Application ID is required");
        return null;
      }

      const parsed = updateApplicationNoteSchema.safeParse({ content });
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message ?? "Invalid note");
        return null;
      }

      setSaving(true);
      setError(null);
      try {
        const updated = await applicationsService.updateNote(
          targetApplicationId,
          noteId,
          {
            content: parsed.data.content,
          },
        );

        setNotes((prev) =>
          prev.map((note) => (note.id === noteId ? updated : note)),
        );

        return updated;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to update note");
        return null;
      } finally {
        setSaving(false);
      }
    },
    [defaultApplicationId],
  );

  const deleteNote = useCallback(
    async (noteId: string, applicationId?: string) => {
      const targetApplicationId = applicationId ?? defaultApplicationId;
      if (!targetApplicationId) {
        setError("Application ID is required");
        return false;
      }

      setSaving(true);
      setError(null);
      try {
        await applicationsService.removeNote(targetApplicationId, noteId);
        setNotes((prev) => prev.filter((note) => note.id !== noteId));
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to delete note");
        return false;
      } finally {
        setSaving(false);
      }
    },
    [defaultApplicationId],
  );

  return {
    notes,
    loading,
    saving,
    error,
    fetchNotes,
    addNote,
    editNote,
    deleteNote,
  };
}
