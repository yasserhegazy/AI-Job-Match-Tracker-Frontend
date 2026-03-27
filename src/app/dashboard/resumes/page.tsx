"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/shared/ui";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import { FileUpload } from "@/shared/ui/file-upload";
import { useToast } from "@/shared/ui/toast";
import { useResumes, ResumeCard, resumeService } from "@/features/resumes";
import { FileText } from "lucide-react";

export default function ResumesPage() {
  const {
    resumes,
    loading,
    uploading,
    error,
    fetchResumes,
    uploadResume,
    setDefault,
    archiveResume,
  } = useResumes();
  const { toast } = useToast();
  const [parsingId, setParsingId] = useState<string | null>(null);

  useEffect(() => {
    fetchResumes();
  }, [fetchResumes]);

  const handleFileSelect = async (file: File) => {
    const result = await uploadResume(file, file.name.replace(/\.[^.]+$/, ""));
    if (result) {
      toast("Resume uploaded successfully", "success");
    } else {
      toast("Failed to upload resume", "error");
    }
  };

  const handleSetDefault = async (id: string) => {
    const ok = await setDefault(id);
    if (ok) toast("Default resume updated", "success");
  };

  const handleArchive = async (id: string) => {
    const ok = await archiveResume(id);
    if (ok) toast("Resume archived", "success");
  };

  const handleParse = async (id: string) => {
    setParsingId(id);
    try {
      await resumeService.triggerParse(id);
      toast("Parsing started", "success");
      // Refresh to get updated status
      await fetchResumes();
    } catch (err) {
      toast(
        err instanceof Error ? err.message : "Failed to start parsing",
        "error",
      );
    } finally {
      setParsingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Resumes</h1>
          <p className="text-sm text-muted mt-1">
            Upload and manage your base resumes. Mark one as default for job
            applications.
          </p>
        </div>
      </div>

      {/* Upload Zone */}
      <FileUpload
        accept=".pdf,.docx"
        maxSize={10 * 1024 * 1024}
        onFileSelect={handleFileSelect}
        disabled={uploading}
        error={error || undefined}
      />
      {uploading && (
        <div className="flex items-center gap-2 text-sm text-muted">
          <LoadingSpinner className="h-4 w-4" />
          Uploading...
        </div>
      )}

      {/* Resume List */}
      {loading && resumes.length === 0 ? (
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner className="h-8 w-8" />
        </div>
      ) : resumes.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="mx-auto h-12 w-12 text-muted mb-3" />
            <h3 className="font-semibold text-lg mb-1">No resumes yet</h3>
            <p className="text-sm text-muted">
              Upload your first resume above to get started.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {resumes.map((resume) => (
            <ResumeCard
              key={resume.id}
              resume={resume}
              onSetDefault={handleSetDefault}
              onArchive={handleArchive}
              onParse={handleParse}
              parseLoading={parsingId === resume.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
