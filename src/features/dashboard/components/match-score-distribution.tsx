import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Skeleton } from "@/shared/feedback/skeleton";
import type { MatchScoreBucket } from "../types";

interface MatchScoreDistributionProps {
  buckets: MatchScoreBucket[];
  loading?: boolean;
  error?: string | null;
}

function DistributionSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-5 w-40" />
      </CardHeader>
      <CardContent className="space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-10 w-full" />
        ))}
      </CardContent>
    </Card>
  );
}

export function MatchScoreDistribution({
  buckets,
  loading,
  error,
}: MatchScoreDistributionProps) {
  if (loading) return <DistributionSkeleton />;

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Match score distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-foreground">Could not load score distribution.</p>
          <p className="text-xs text-muted mt-1">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (buckets.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Match score distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted">
            No scored jobs yet. Analyze jobs to see score ranges.
          </p>
        </CardContent>
      </Card>
    );
  }

  const maxCount = Math.max(...buckets.map((bucket) => bucket.count), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Match score distribution</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {buckets.map((bucket) => {
          const width = Math.round((bucket.count / maxCount) * 100);
          return (
            <div key={bucket.rangeLabel}>
              <div className="mb-1 flex items-center justify-between text-xs text-muted">
                <span>{bucket.rangeLabel}</span>
                <span>{bucket.count}</span>
              </div>
              <div className="h-2 rounded-full bg-elevated">
                <div
                  className="h-2 rounded-full bg-accent"
                  style={{ width: `${Math.max(8, width)}%` }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
