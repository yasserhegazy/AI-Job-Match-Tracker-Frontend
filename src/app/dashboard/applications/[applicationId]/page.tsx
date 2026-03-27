"use client";

import { use, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, BriefcaseBusiness } from "lucide-react";
import { Card, CardContent } from "@/shared/ui";
import { Skeleton } from "@/shared/feedback/skeleton";
import { useToast } from "@/shared/ui/toast";
import {
  ApplicationDetail,
  useApplication,
  useApplicationNotes,
  useUpdateApplicationStatus,
  type ApplicationStatus,
} from "@/features/applications";

export default function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ applicationId: string }>;
}) {
  const { applicationId } = use(params);
  const { toast } = useToast();

  const {
    application,
    events,
    history,
    loading,
    error,
    setApplication,
    fetchApplication,
  } = useApplication();

  const {
    notes,
    loading: notesLoading,
    saving: notesSaving,
    error: notesError,
    fetchNotes,
    addNote,
    editNote,
    deleteNote,
  } = useApplicationNotes(applicationId);

  const {
    updating: updatingStatus,
    error: statusError,
    updateStatus,
  } = useUpdateApplicationStatus(applicationId);

  useEffect(() => {
    fetchApplication(applicationId);
    fetchNotes(applicationId);
  }, [applicationId, fetchApplication, fetchNotes]);

  const handleStatusChange = async (status: ApplicationStatus) => {
    const updated = await updateStatus(status);
    if (!updated) {
      toast("Failed to update status", "error");
      return;
    }

    setApplication(updated);
    toast("Application status updated", "success");
  };

  const handleAddNote = async (content: string) => {
    const created = await addNote(content, applicationId);
    if (created) toast("Note added", "success");
  };

  const handleEditNote = async (noteId: string, content: string) => {
    const updated = await editNote(noteId, content, applicationId);
    if (updated) toast("Note updated", "success");
  };

  const handleDeleteNote = async (noteId: string) => {
    const ok = await deleteNote(noteId, applicationId);
    if (ok) toast("Note deleted", "success");
  };

  if (loading && !application) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-56 w-full" />
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="space-y-4">
        <Link
          href="/dashboard/applications"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Applications
        </Link>

        <Card>
          <CardContent className="py-12 text-center">
            <BriefcaseBusiness className="mx-auto mb-3 h-10 w-10 text-muted" />
            <p className="text-sm text-danger">{error || "Application not found"}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/applications"
        className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </Link>

      <ApplicationDetail
        application={application}
        events={events}
        history={history}
        notes={notes}
        notesLoading={notesLoading}
        notesSaving={notesSaving}
        timelineLoading={loading}
        updatingStatus={updatingStatus}
        error={error || notesError || statusError}
        onStatusChange={handleStatusChange}
        onAddNote={handleAddNote}
        onEditNote={handleEditNote}
        onDeleteNote={handleDeleteNote}
      />
    </div>
  );
}
