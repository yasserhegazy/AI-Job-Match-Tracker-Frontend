"use client";

import { use, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { Card, CardContent, FormMessage } from "@/shared/ui";
import { Skeleton } from "@/shared/feedback/skeleton";
import {
  ATSRecommendations,
  ResumeVersionDiff,
  ResumeVersionEditor,
  useResumeVersion,
} from "@/features/generation";

export default function ResumeVersionDetailPage({
  params,
}: {
  params: Promise<{ versionId: string }>;
}) {
  const { versionId } = use(params);
  const {
    resumeVersion,
    sections,
    loading,
    error,
    fetchResumeVersion,
    updateResumeVersion,
    updateSection,
  } = useResumeVersion();

  useEffect(() => {
    fetchResumeVersion(versionId);
  }, [fetchResumeVersion, versionId]);

  if (loading && !resumeVersion) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-12 w-1/2" />
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  if (error || !resumeVersion) {
    return (
      <div className="space-y-4">
        <Link
          href="/dashboard/resume-versions"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Resume Versions
        </Link>
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="mx-auto h-10 w-10 text-muted mb-3" />
            <p className="text-sm text-danger">{error || "Resume version not found"}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link
          href="/dashboard/resume-versions"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
        <h1 className="text-2xl font-bold">{resumeVersion.title}</h1>
      </div>

      <ResumeVersionEditor
        version={resumeVersion}
        sections={sections}
        onUpdateVersion={(data) => updateResumeVersion(versionId, data)}
        onUpdateSection={(sectionId, data) => updateSection(versionId, sectionId, data)}
      />

      <ATSRecommendations
        recommendations={resumeVersion.atsRecommendations || []}
      />

      <ResumeVersionDiff changes={resumeVersion.changes || []} />

      {error ? <FormMessage>{error}</FormMessage> : null}
    </div>
  );
}
