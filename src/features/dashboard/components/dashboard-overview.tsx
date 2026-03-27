import { Card, CardContent } from "@/shared/ui/card";
import { Skeleton } from "@/shared/feedback/skeleton";
import type { DashboardKpi } from "../types";

interface DashboardOverviewProps {
  metrics: DashboardKpi[];
  loading?: boolean;
  error?: string | null;
}

function MetricCard({ metric }: { metric: DashboardKpi }) {
  const delta = metric.deltaPct;
  const deltaClassName =
    typeof delta === "number"
      ? delta > 0
        ? "text-success"
        : delta < 0
          ? "text-destructive"
          : "text-muted"
      : "text-muted";

  return (
    <Card>
      <CardContent className="space-y-2 p-5">
        <p className="text-xs uppercase tracking-wide text-muted">{metric.label}</p>
        <p className="text-2xl font-bold text-foreground">{metric.value}</p>
        {typeof delta === "number" && (
          <p className={`text-xs ${deltaClassName}`}>
            {delta > 0 ? "+" : ""}
            {delta}% vs last period
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function MetricSkeleton() {
  return (
    <Card>
      <CardContent className="space-y-3 p-5">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-8 w-16" />
        <Skeleton className="h-3 w-28" />
      </CardContent>
    </Card>
  );
}

export function DashboardOverview({ metrics, loading, error }: DashboardOverviewProps) {
  if (loading) {
    return (
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <MetricSkeleton key={index} />
        ))}
      </section>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-5">
          <p className="text-sm font-medium text-foreground">Unable to load overview</p>
          <p className="text-xs text-muted mt-1">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (metrics.length === 0) {
    return (
      <Card>
        <CardContent className="p-5">
          <p className="text-sm font-medium">No metrics yet</p>
          <p className="text-xs text-muted mt-1">
            Start tracking applications to populate dashboard insights.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <MetricCard key={metric.key} metric={metric} />
      ))}
    </section>
  );
}
