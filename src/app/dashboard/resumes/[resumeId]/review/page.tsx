"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, LoadingSpinner, Separator } from "@/shared/ui";
import { useToast } from "@/shared/ui/toast";
import { ArrowLeft, FileSearch } from "lucide-react";
import { resumeService } from "@/features/resumes";
import type { ParseRun } from "@/features/resumes";
import { useReviewParsedData } from "@/features/resumes/hooks/use-review-parsed-data";
import { ParsedDataReview } from "@/features/resumes/components/parsed-data-review";
import { ConfirmDialog } from "@/features/resumes/components/confirm-dialog";

export default function ReviewPage({
  params,
}: {
  params: Promise<{ resumeId: string }>;
}) {
  const { resumeId } = use(params);
  const router = useRouter();
  const { toast } = useToast();
  const [parseRunId, setParseRunId] = useState<string | null>(null);
  const [loadingRuns, setLoadingRuns] = useState(true);
  const [runsError, setRunsError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Find the latest completed parse run
  useEffect(() => {
    let cancelled = false;
    async function findLatestRun() {
      setLoadingRuns(true);
      try {
        const runs = await resumeService.getParseRuns(resumeId);
        const completed = runs.find((r: ParseRun) => r.status === "completed");
        if (cancelled) return;
        if (completed) {
          setParseRunId(completed.id);
        } else {
          setRunsError("No completed parse run found for this resume.");
        }
      } catch (err) {
        if (cancelled) return;
        setRunsError(
          err instanceof Error ? err.message : "Failed to load parse runs",
        );
      } finally {
        if (!cancelled) setLoadingRuns(false);
      }
    }
    findLatestRun();
    return () => {
      cancelled = true;
    };
  }, [resumeId]);

  if (loadingRuns || !parseRunId) {
    if (loadingRuns) {
      return (
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      );
    }
    return (
      <div className="space-y-4">
        <Link
          href={`/dashboard/resumes/${resumeId}`}
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Resume
        </Link>
        <Card>
          <CardContent className="py-12 text-center">
            <FileSearch className="mx-auto h-12 w-12 text-muted mb-3" />
            <h3 className="font-semibold text-lg mb-1">No parsed data</h3>
            <p className="text-sm text-danger">
              {runsError || "Parse the resume first to review extracted data."}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <ReviewContent
      resumeId={resumeId}
      parseRunId={parseRunId}
      confirmOpen={confirmOpen}
      setConfirmOpen={setConfirmOpen}
      toast={toast}
      router={router}
    />
  );
}

function ReviewContent({
  resumeId,
  parseRunId,
  confirmOpen,
  setConfirmOpen,
  toast,
  router,
}: {
  resumeId: string;
  parseRunId: string;
  confirmOpen: boolean;
  setConfirmOpen: (open: boolean) => void;
  toast: (message: string, variant: "success" | "error" | "info") => void;
  router: ReturnType<typeof useRouter>;
}) {
  const {
    parseRun,
    editedData,
    isLoading,
    isConfirming,
    error,
    updateSection,
    resetEdits,
    confirmData,
    isDirty,
  } = useReviewParsedData(resumeId, parseRunId);

  const handleConfirm = async (updateSummary: boolean) => {
    const result = await confirmData(updateSummary);
    if (result) {
      toast(result.message || "Data applied to profile", "success");
      setConfirmOpen(false);
      router.push(`/dashboard/resumes/${resumeId}`);
    } else if (error) {
      toast(error, "error");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error && !editedData) {
    return (
      <div className="space-y-4">
        <Link
          href={`/dashboard/resumes/${resumeId}`}
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Resume
        </Link>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-sm text-danger">{error}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!editedData) {
    return (
      <div className="space-y-4">
        <Link
          href={`/dashboard/resumes/${resumeId}`}
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Resume
        </Link>
        <Card>
          <CardContent className="py-12 text-center">
            <FileSearch className="mx-auto h-12 w-12 text-muted mb-3" />
            <h3 className="font-semibold text-lg mb-1">No parsed data</h3>
            <p className="text-sm text-muted">
              The parser didn&apos;t extract any data from this resume.
            </p>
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
          href={`/dashboard/resumes/${resumeId}`}
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        <Separator orientation="vertical" className="h-5" />
        <div>
          <h1 className="text-xl font-bold">Review Parsed Data</h1>
          <p className="text-sm text-muted mt-0.5">
            Review and edit the extracted data before applying to your profile.
            {parseRun && (
              <>
                {" "}
                Parsed with {parseRun.parserName} v{parseRun.parserVersion}.
              </>
            )}
          </p>
        </div>
      </div>

      {/* Editor */}
      <ParsedDataReview
        data={editedData}
        onUpdate={updateSection}
        onReset={resetEdits}
        onConfirm={() => setConfirmOpen(true)}
        isDirty={isDirty}
        isConfirming={isConfirming}
      />

      {/* Confirm Dialog */}
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        data={editedData}
        onConfirm={handleConfirm}
        isConfirming={isConfirming}
      />
    </div>
  );
}
