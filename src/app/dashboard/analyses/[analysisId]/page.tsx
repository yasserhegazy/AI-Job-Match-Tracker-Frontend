"use client";

import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Badge, Card, CardContent, Separator } from "@/shared/ui";
import { useToast } from "@/shared/ui/toast";
import { Skeleton } from "@/shared/feedback/skeleton";
import { ArrowLeft } from "lucide-react";
import {
  EvidenceDetailModal,
  EvidenceList,
  GapsList,
  MatchScoreCard,
  ScoreBreakdown,
  StrengthsList,
  matchingService,
  useAnalysis,
  useAnalysisEvidence,
  type AnalysisEvidenceItem,
  type AnalysisGap,
  type AnalysisStatus,
  type AnalysisStrength,
} from "@/features/matching";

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

function LoadingState() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-44" />
      <Skeleton className="h-48 w-full" />
      <div className="grid gap-4 lg:grid-cols-2">
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-72 w-full" />
      </div>
    </div>
  );
}

export default function AnalysisDetailPage({
  params,
}: {
  params: Promise<{ analysisId: string }>;
}) {
  const { analysisId } = use(params);
  const { analysis, loading, error, fetchAnalysis } = useAnalysis();
  const {
    evidence,
    loading: evidenceLoading,
    error: evidenceError,
    fetchEvidence,
  } = useAnalysisEvidence();
  const [strengths, setStrengths] = useState<AnalysisStrength[]>([]);
  const [gaps, setGaps] = useState<AnalysisGap[]>([]);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [insightsError, setInsightsError] = useState<string | null>(null);
  const [selectedEvidence, setSelectedEvidence] = useState<AnalysisEvidenceItem | null>(null);
  const { toast } = useToast();

  const fetchInsights = useCallback(async () => {
    setInsightsLoading(true);
    setInsightsError(null);
    try {
      const [strengthData, gapData] = await Promise.all([
        matchingService.getStrengths(analysisId),
        matchingService.getGaps(analysisId),
      ]);
      setStrengths(strengthData);
      setGaps(gapData);
    } catch (err) {
      setInsightsError(err instanceof Error ? err.message : "Failed to load strengths and gaps");
    } finally {
      setInsightsLoading(false);
    }
  }, [analysisId]);

  useEffect(() => {
    fetchAnalysis(analysisId);
    fetchEvidence(analysisId);
    fetchInsights();
  }, [analysisId, fetchAnalysis, fetchEvidence, fetchInsights]);

  useEffect(() => {
    if (error) toast(error, "error");
  }, [error, toast]);

  useEffect(() => {
    if (evidenceError) toast(evidenceError, "error");
  }, [evidenceError, toast]);

  useEffect(() => {
    if (insightsError) toast(insightsError, "error");
  }, [insightsError, toast]);

  if (loading && !analysis) {
    return <LoadingState />;
  }

  if (!analysis) {
    return (
      <Card>
        <CardContent className="py-10 text-center">
          <p className="text-sm text-danger">{error || "Analysis not found."}</p>
        </CardContent>
      </Card>
    );
  }

  const isCompleted = analysis.status === "completed";

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard/analyses"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        <Separator orientation="vertical" className="h-5" />
        <div className="min-w-0">
          <h1 className="text-xl font-bold truncate">Analysis {analysis.id}</h1>
          <p className="text-xs text-muted mt-1">
            Job {analysis.jobId} • Base resume {analysis.baseResumeId}
          </p>
        </div>
        <Badge className="ml-auto" variant={statusConfig[analysis.status].variant}>
          {statusConfig[analysis.status].label}
        </Badge>
      </div>

      <MatchScoreCard analysis={analysis} />

      {!isCompleted && (
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-muted">
              This analysis is still {analysis.status}. Score details, strengths, gaps, and evidence will appear when it completes.
            </p>
          </CardContent>
        </Card>
      )}

      <ScoreBreakdown components={analysis.scoreBreakdown ?? []} />

      <div className="grid gap-4 lg:grid-cols-2">
        {insightsLoading ? (
          <>
            <Skeleton className="h-72 w-full" />
            <Skeleton className="h-72 w-full" />
          </>
        ) : (
          <>
            <StrengthsList strengths={strengths} />
            <GapsList gaps={gaps} />
          </>
        )}
      </div>

      {evidenceLoading ? (
        <Skeleton className="h-80 w-full" />
      ) : (
        <EvidenceList evidence={evidence} onSelect={setSelectedEvidence} />
      )}

      <EvidenceDetailModal
        open={Boolean(selectedEvidence)}
        evidence={selectedEvidence}
        onOpenChange={(open) => {
          if (!open) setSelectedEvidence(null);
        }}
      />
    </div>
  );
}
