import { Badge } from "@/shared/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Skeleton } from "@/shared/feedback/skeleton";
import type { ResumeInsight } from "../types";

interface ResumeImprovementInsightsProps {
  insights: ResumeInsight[];
  loading?: boolean;
  error?: string | null;
}

const priorityVariant: Record<ResumeInsight["priority"], "danger" | "warning" | "secondary"> = {
  high: "danger",
  medium: "warning",
  low: "secondary",
};

function InsightSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-5 w-48" />
      </CardHeader>
      <CardContent className="space-y-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-14 w-full" />
        ))}
      </CardContent>
    </Card>
  );
}

export function ResumeImprovementInsights({
  insights,
  loading,
  error,
}: ResumeImprovementInsightsProps) {
  if (loading) return <InsightSkeleton />;

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Resume improvement insights</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-foreground">Could not load resume insights.</p>
          <p className="text-xs text-muted mt-1">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (insights.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Resume improvement insights</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted">
            No insights available yet. Generate a tailored resume to receive suggestions.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Resume improvement insights</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {insights.map((insight) => (
          <div key={insight.id} className="rounded-md border border-border p-3">
            <div className="mb-1 flex items-start justify-between gap-2">
              <p className="text-sm font-medium text-foreground">{insight.title}</p>
              <Badge variant={priorityVariant[insight.priority]}>
                {insight.priority}
              </Badge>
            </div>
            <p className="text-xs text-muted">{insight.description}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
