import { Badge } from "@/shared/ui";
import type { ExportStatus, ExportTaskStatusType } from "../types";

const statusMap: Record<
  ExportTaskStatusType,
  { label: string; variant: "outline" | "warning" | "success" | "danger" }
> = {
  queued: { label: "Queued", variant: "outline" },
  pending: { label: "Pending", variant: "outline" },
  processing: { label: "Exporting", variant: "warning" },
  completed: { label: "Ready", variant: "success" },
  failed: { label: "Failed", variant: "danger" },
};

interface ExportStatusIndicatorProps {
  status?: ExportStatus;
}

export function ExportStatusIndicator({ status }: ExportStatusIndicatorProps) {
  if (!status) return null;

  const config = statusMap[status.status];
  const withProgress =
    status.status === "processing" && typeof status.progress === "number";

  return (
    <Badge variant={config.variant}>
      {withProgress ? `${config.label} (${Math.round(status.progress ?? 0)}%)` : config.label}
    </Badge>
  );
}
