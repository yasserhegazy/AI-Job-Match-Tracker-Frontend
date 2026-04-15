"use client";

import { use, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { Card, CardContent, FormMessage } from "@/shared/ui";
import { Skeleton } from "@/shared/feedback/skeleton";
import { CoverLetterEditor, useCoverLetter } from "@/features/generation";

export default function CoverLetterDetailPage({
  params,
}: {
  params: Promise<{ letterId: string }>;
}) {
  const { letterId } = use(params);
  const { coverLetter, loading, error, fetchCoverLetter, updateCoverLetter } =
    useCoverLetter();

  useEffect(() => {
    fetchCoverLetter(letterId);
  }, [fetchCoverLetter, letterId]);

  if (loading && !coverLetter) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-12 w-1/2" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (error || !coverLetter) {
    return (
      <div className="space-y-4">
        <Link
          href="/dashboard/cover-letters"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Cover Letters
        </Link>
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="mx-auto h-10 w-10 text-muted mb-3" />
            <p className="text-sm text-danger">{error || "Cover letter not found"}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link
          href="/dashboard/cover-letters"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
        <h1 className="text-2xl font-bold">{coverLetter.title}</h1>
      </div>

      <CoverLetterEditor
        coverLetter={coverLetter}
        onUpdate={(data) => updateCoverLetter(letterId, data)}
      />

      {error ? <FormMessage>{error}</FormMessage> : null}
    </div>
  );
}
