import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Skeleton } from "@/shared/feedback/skeleton";
import type { DashboardPipelineStats } from "../types";

interface PipelineStatsProps {
  pipelineStats: DashboardPipelineStats | null;
  loading?: boolean;
  error?: string | null;
}

function PipelineStatsSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-5 w-28" />
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-14 w-full" />
          ))}
        </div>
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
      </CardContent>
    </Card>
  );
}

export function PipelineStats({ pipelineStats, loading, error }: PipelineStatsProps) {
  if (loading) return <PipelineStatsSkeleton />;

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Pipeline stats</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-foreground">Could not load pipeline stats.</p>
          <p className="text-xs text-muted mt-1">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (!pipelineStats) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Pipeline stats</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted">No pipeline data available.</p>
        </CardContent>
      </Card>
    );
  }

  const summary = [
    { label: "Total", value: pipelineStats.totalApplications },
    { label: "Interviews", value: pipelineStats.activeInterviews },
    { label: "Offers", value: pipelineStats.offers },
    { label: "Rejected", value: pipelineStats.rejected },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Pipeline stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {summary.map((item) => (
            <div key={item.label} className="rounded-md border border-border p-3">
              <p className="text-xs text-muted">{item.label}</p>
              <p className="text-xl font-semibold">{item.value}</p>
            </div>
          ))}
        </div>

        {pipelineStats.stageBreakdown.length > 0 && (
          <div className="space-y-2">
            {pipelineStats.stageBreakdown.map((stage) => {
              const denominator = Math.max(pipelineStats.totalApplications, 1);
              const width = Math.max(4, Math.round((stage.count / denominator) * 100));
              return (
                <div key={stage.stage}>
                  <div className="mb-1 flex items-center justify-between text-xs text-muted">
                    <span>{stage.stage}</span>
                    <span>{stage.count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-elevated">
                    <div
                      className="h-2 rounded-full bg-primary"
                      style={{ width: `${Math.min(100, width)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
