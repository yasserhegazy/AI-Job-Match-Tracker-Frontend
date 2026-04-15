"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Badge, Card, CardContent } from "@/shared/ui";
import { useToast } from "@/shared/ui/toast";
import { Skeleton } from "@/shared/feedback/skeleton";
import { BarChart3 } from "lucide-react";
import { RunAnalysisButton, useAnalyses, type AnalysisStatus } from "@/features/matching";

const statusConfig: Record<
  AnalysisStatus,
  { label: string; variant: "outline" | "warning" | "success" | "danger" }
> = {
  pending: { label: "Pending", variant: "outline" },
  queued: { label: "Queued", variant: "outline" },
  processing: { label: "Processing", variant: "warning" },
  completed: { label: "Completed", variant: "success" },
  failed: { label: "Failed", variant: "danger" },
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function AnalysesPage() {
  const { analyses, loading, error, fetchAnalyses, total } = useAnalyses();
  const { toast } = useToast();

  useEffect(() => {
    fetchAnalyses();
  }, [fetchAnalyses]);

  useEffect(() => {
    if (error) toast(error, "error");
  }, [error, toast]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analyses</h1>
        <p className="text-sm text-muted mt-1">
          Run and review job-match analyses for your saved resumes.
        </p>
      </div>

      <RunAnalysisButton
        onCompleted={async () => {
          await fetchAnalyses();
        }}
      />

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">Recent analyses</h2>
        <span className="text-xs text-muted">{total ?? analyses.length} total</span>
      </div>

      {loading && analyses.length === 0 ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="py-4 space-y-3">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-3 w-2/3" />
                <Skeleton className="h-3 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : analyses.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <BarChart3 className="mx-auto mb-3 h-10 w-10 text-muted" />
            <h3 className="text-lg font-semibold">No analyses yet</h3>
            <p className="text-sm text-muted mt-1">
              Start your first analysis using the form above.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {analyses.map((analysis) => (
            <Link key={analysis.id} href={`/dashboard/analyses/${analysis.id}`}>
              <Card className="transition-colors hover:border-primary/30">
                <CardContent className="py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {analysis.jobTitle || `Job ${analysis.jobId}`}
                      </p>
                      <p className="text-xs text-muted">
                        {analysis.companyName || "Unknown company"}
                      </p>
                      <p className="text-xs text-muted">
                        Base resume: {analysis.baseResumeId}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <Badge variant={statusConfig[analysis.status].variant}>
                        {statusConfig[analysis.status].label}
                      </Badge>
                      <p className="text-sm font-semibold text-foreground">
                        {typeof analysis.overallScore === "number"
                          ? `${Math.round(analysis.overallScore)}%`
                          : "--"}
                      </p>
                      <p className="text-xs text-muted">{formatDate(analysis.createdAt)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
