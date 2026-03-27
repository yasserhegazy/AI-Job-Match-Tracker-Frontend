import { Badge, Card, CardContent, Progress } from "@/shared/ui";
import type { AnalysisDetail, AnalysisStatus } from "../types";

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

interface MatchScoreCardProps {
  analysis: Pick<
    AnalysisDetail,
    "status" | "overallScore" | "summaryText" | "createdAt" | "updatedAt"
  >;
}

export function MatchScoreCard({ analysis }: MatchScoreCardProps) {
  const score = analysis.overallScore;
  const scoreValue = typeof score === "number" ? Math.max(0, Math.min(score, 100)) : 0;

  return (
    <Card>
      <CardContent className="space-y-5 py-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted">Overall Match Score</p>
            <div className="mt-1 text-4xl font-bold text-foreground">
              {typeof score === "number" ? `${Math.round(score)}%` : "--"}
            </div>
          </div>
          <Badge variant={statusConfig[analysis.status].variant}>
            {statusConfig[analysis.status].label}
          </Badge>
        </div>

        <Progress value={scoreValue} className="h-2" />

        {analysis.summaryText ? (
          <p className="text-sm text-muted leading-6">{analysis.summaryText}</p>
        ) : (
          <p className="text-sm text-muted">No summary available yet.</p>
        )}
      </CardContent>
    </Card>
  );
}
