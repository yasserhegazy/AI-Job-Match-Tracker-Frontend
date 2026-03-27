"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { Card, CardContent, Badge, Button, Separator, LoadingSpinner } from "@/shared/ui";
import { useToast } from "@/shared/ui/toast";
import {
  ArrowLeft,
  FileText,
  Calendar,
  HardDrive,
  Hash,
  Eye,
} from "lucide-react";
import { resumeService } from "@/features/resumes";
import type { ResumeDetail, ParseRun } from "@/features/resumes";
import { useParseResume } from "@/features/resumes/hooks/use-parse-resume";
import { ParseStatusBadge } from "@/features/resumes/components/parse-status-badge";
import { ParseActionButton } from "@/features/resumes/components/parse-action-button";
import { ParseProcessingState } from "@/features/resumes/components/parse-processing-state";
import { ParseErrorState } from "@/features/resumes/components/parse-error-state";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function ResumeDetailPage({
  params,
}: {
  params: Promise<{ resumeId: string }>;
}) {
  const { resumeId } = use(params);
  const [resume, setResume] = useState<ResumeDetail | null>(null);
  const [parseRuns, setParseRuns] = useState<ParseRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const parseStatus = resume?.parsingStatus as ParseRun["status"] | undefined;

  const { latestParseRun, isPolling, triggerParse, error: parseError } =
    useParseResume({
      resumeId,
      initialStatus: parseStatus,
    });

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const [detail, runs] = await Promise.all([
          resumeService.getById(resumeId),
          resumeService.getParseRuns(resumeId),
        ]);
        if (cancelled) return;
        setResume(detail);
        setParseRuns(runs);
      } catch (err) {
        if (cancelled) return;
        setError(
          err instanceof Error ? err.message : "Failed to load resume",
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [resumeId]);

  // Sync latest parse run into the runs list
  useEffect(() => {
    if (latestParseRun) {
      setParseRuns((prev) => {
        const exists = prev.some((r) => r.id === latestParseRun.id);
        if (exists) {
          return prev.map((r) =>
            r.id === latestParseRun.id ? latestParseRun : r,
          );
        }
        return [latestParseRun, ...prev];
      });
    }
  }, [latestParseRun]);

  const handleParse = async () => {
    const run = await triggerParse();
    if (run) {
      toast("Parsing started", "success");
    } else if (parseError) {
      toast(parseError, "error");
    }
  };

  const currentStatus =
    latestParseRun?.status ?? (parseStatus as ParseRun["status"] | undefined);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="space-y-4">
        <Link
          href="/dashboard/resumes"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Resumes
        </Link>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-sm text-danger">{error || "Resume not found"}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard/resumes"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        <Separator orientation="vertical" className="h-5" />
        <h1 className="text-xl font-bold truncate">{resume.title}</h1>
      </div>

      {/* Metadata Card */}
      <Card>
        <CardContent className="py-5">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0 space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-semibold text-foreground">
                  {resume.title}
                </h2>
                {resume.isDefault && <Badge>Default</Badge>}
                {currentStatus && (
                  <ParseStatusBadge status={currentStatus} />
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <div className="flex items-center gap-2 text-muted">
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{resume.fileName}</span>
                </div>
                <div className="flex items-center gap-2 text-muted">
                  <HardDrive className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {resume.fileType.toUpperCase()} &middot;{" "}
                    {formatFileSize(resume.fileSizeBytes)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-muted">
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  <span>{formatDate(resume.uploadedAt)}</span>
                </div>
                <div className="flex items-center gap-2 text-muted">
                  <Hash className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate font-mono text-xs">
                    {resume.checksum.slice(0, 12)}...
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Parse Actions */}
      <div className="flex items-center gap-3">
        {currentStatus !== "completed" && (
          <ParseActionButton
            parsingStatus={currentStatus ?? ""}
            onParse={handleParse}
            loading={isPolling}
          />
        )}
        {currentStatus === "completed" && (
          <Button asChild variant="default" size="sm">
            <Link href={`/dashboard/resumes/${resumeId}/review`}>
              <Eye className="h-4 w-4" />
              Review Parsed Data
            </Link>
          </Button>
        )}
      </div>

      {/* Processing State */}
      {(currentStatus === "pending" || currentStatus === "processing") && (
        <ParseProcessingState />
      )}

      {/* Error State */}
      {currentStatus === "failed" && (
        <ParseErrorState
          errorMessage={latestParseRun?.errorMessage ?? "Unknown error"}
          onRetry={handleParse}
          loading={isPolling}
        />
      )}

      {/* Parse Runs History */}
      {parseRuns.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">
            Parse History
          </h3>
          <div className="space-y-2">
            {parseRuns.map((run) => (
              <Card key={run.id} className="p-0">
                <CardContent className="px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-sm">
                      <ParseStatusBadge status={run.status} />
                      <span className="text-muted">
                        {run.parserName} v{run.parserVersion}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted">
                      <span>{formatDate(run.createdAt)}</span>
                      {run.status === "completed" && (
                        <Link
                          href={`/dashboard/resumes/${resumeId}/review`}
                          className="text-primary hover:underline"
                        >
                          Review
                        </Link>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
