import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Skeleton } from "@/shared/feedback/skeleton";
import type { DashboardActivity } from "../types";

interface RecentActivityProps {
  activities: DashboardActivity[];
  loading?: boolean;
  error?: string | null;
}

function ActivitySkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-5 w-32" />
      </CardHeader>
      <CardContent className="space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-12 w-full" />
        ))}
      </CardContent>
    </Card>
  );
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function RecentActivity({ activities, loading, error }: RecentActivityProps) {
  if (loading) return <ActivitySkeleton />;

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent activity</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-foreground">Could not load activity feed.</p>
          <p className="text-xs text-muted mt-1">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (activities.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent activity</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted">
            Nothing to show yet. Your latest updates will appear here.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {activities.slice(0, 6).map((activity) => (
          <div key={activity.id} className="rounded-md border border-border p-3">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-medium text-foreground">{activity.title}</p>
              <span className="text-xs text-muted whitespace-nowrap">
                {formatDate(activity.occurredAt)}
              </span>
            </div>
            {activity.description && (
              <p className="mt-1 text-xs text-muted">{activity.description}</p>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
