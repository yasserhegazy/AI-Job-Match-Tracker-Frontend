"use client";

import { useState } from "react";
import { Building2, CalendarDays, Link2, MapPin, Notebook } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, Button } from "@/shared/ui";
import { EmptyState } from "@/shared/feedback/empty-state";
import { FormMessage } from "@/shared/ui/form-message";
import { ApplicationNoteForm } from "./application-note-form";
import { ApplicationTimeline } from "./application-timeline";
import { StatusSelector } from "./status-selector";
import type {
  Application,
  ApplicationEvent,
  ApplicationHistoryItem,
  ApplicationNote,
  ApplicationStatus,
} from "../types";

interface ApplicationDetailProps {
  application: Application;
  events: ApplicationEvent[];
  history: ApplicationHistoryItem[];
  notes: ApplicationNote[];
  notesLoading?: boolean;
  notesSaving?: boolean;
  timelineLoading?: boolean;
  updatingStatus?: boolean;
  error?: string | null;
  onStatusChange: (status: ApplicationStatus) => Promise<void> | void;
  onAddNote: (content: string) => Promise<void> | void;
  onEditNote: (noteId: string, content: string) => Promise<void> | void;
  onDeleteNote: (noteId: string) => Promise<void> | void;
}

export function ApplicationDetail({
  application,
  events,
  history,
  notes,
  notesLoading,
  notesSaving,
  timelineLoading,
  updatingStatus,
  error,
  onStatusChange,
  onAddNote,
  onEditNote,
  onDeleteNote,
}: ApplicationDetailProps) {
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="space-y-4 px-5 py-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold text-foreground">
                {application.jobTitle}
              </h1>
              <p className="flex items-center gap-1.5 text-sm text-muted">
                <Building2 className="h-4 w-4" />
                {application.companyName}
              </p>
              {application.location ? (
                <p className="flex items-center gap-1.5 text-sm text-muted">
                  <MapPin className="h-4 w-4" />
                  {application.location}
                </p>
              ) : null}
            </div>
            <StatusSelector
              value={application.status}
              onChange={onStatusChange}
              disabled={updatingStatus}
            />
          </div>

          <div className="grid gap-2 text-sm text-muted sm:grid-cols-2">
            <p className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              Created {new Date(application.createdAt).toLocaleString()}
            </p>
            <p className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              Updated {new Date(application.updatedAt).toLocaleString()}
            </p>
            {application.appliedAt ? (
              <p className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" />
                Applied {new Date(application.appliedAt).toLocaleString()}
              </p>
            ) : null}
            {application.jobUrl ? (
              <a
                href={application.jobUrl}
                className="flex items-center gap-1.5 text-primary hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                <Link2 className="h-4 w-4" />
                Job posting
              </a>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Notes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ApplicationNoteForm onSubmit={onAddNote} submitting={notesSaving} />

          {notesLoading ? (
            <p className="text-sm text-muted">Loading notes...</p>
          ) : notes.length === 0 ? (
            <EmptyState
              icon={Notebook}
              title="No notes yet"
              description="Capture prep points and post-interview updates here."
              className="py-6"
            />
          ) : (
            <div className="space-y-3">
              {notes.map((note) => (
                <Card key={note.id} className="p-0">
                  <CardContent className="space-y-3 px-4 py-3">
                    {editingNoteId === note.id ? (
                      <ApplicationNoteForm
                        initialValue={note.content}
                        submitLabel="Save"
                        submitting={notesSaving}
                        onSubmit={async (content) => {
                          await onEditNote(note.id, content);
                          setEditingNoteId(null);
                        }}
                        onCancel={() => setEditingNoteId(null)}
                      />
                    ) : (
                      <>
                        <p className="whitespace-pre-wrap text-sm text-foreground">
                          {note.content}
                        </p>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-muted">
                            Updated {new Date(note.updatedAt).toLocaleString()}
                          </p>
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setEditingNoteId(note.id)}
                            >
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => onDeleteNote(note.id)}
                              disabled={notesSaving}
                            >
                              Delete
                            </Button>
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <ApplicationTimeline
        events={events}
        history={history}
        loading={timelineLoading}
        error={error}
      />

      {error ? <FormMessage>{error}</FormMessage> : null}
    </div>
  );
}
