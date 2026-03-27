import { Badge, Card, CardContent } from "@/shared/ui";
import { Clock3 } from "lucide-react";
import type { IntegrationSyncRun } from "../types";

const statusToVariant: Record<
  IntegrationSyncRun["status"],
  "secondary" | "success" | "warning" | "danger"
> = {
  pending: "warning",
  processing: "warning",
  completed: "success",
  failed: "danger",
};

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

interface SyncStatusCardProps {
  run: IntegrationSyncRun;
}

export function SyncStatusCard({ run }: SyncStatusCardProps) {
  return (
    <Card>
      <CardContent className="py-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Clock3 className="h-4 w-4 text-muted" />
            <p className="text-sm font-medium capitalize">{run.provider} sync</p>
          </div>
          <Badge variant={statusToVariant[run.status]} className="capitalize">
            {run.status}
          </Badge>
        </div>

        <div className="text-xs text-muted space-y-1">
          <p>Started: {formatDate(run.startedAt)}</p>
          <p>Completed: {formatDate(run.completedAt)}</p>
          <p>Triggered by: {run.triggeredBy}</p>
        </div>

        {run.errorMessage && (
          <p className="text-xs text-danger rounded-md border border-danger/30 p-2">
            {run.errorMessage}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
