import { Badge } from "@/shared/ui";
import type { JobStatus } from "../types";

const statusConfig: Record<
  JobStatus,
  {
    label: string;
    variant: "default" | "secondary" | "success" | "warning" | "danger" | "outline";
  }
> = {
  draft: { label: "Draft", variant: "outline" },
  processing: { label: "Processing", variant: "warning" },
  ready: { label: "Ready", variant: "success" },
  parsed: { label: "Parsed", variant: "success" },
  failed: { label: "Failed", variant: "danger" },
  archived: { label: "Archived", variant: "secondary" },
};

interface JobStatusBadgeProps {
  status: JobStatus;
  className?: string;
}

export function JobStatusBadge({ status, className }: JobStatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  );
}
