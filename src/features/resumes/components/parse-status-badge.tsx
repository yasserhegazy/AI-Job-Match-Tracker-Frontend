import { Badge } from "@/shared/ui";
import type { ParseRun } from "../types";

const statusConfig: Record<
  ParseRun["status"],
  { variant: "outline" | "warning" | "success" | "danger"; label: string }
> = {
  pending: { variant: "outline", label: "Pending" },
  processing: { variant: "warning", label: "Processing..." },
  completed: { variant: "success", label: "Parsed" },
  failed: { variant: "danger", label: "Failed" },
};

interface ParseStatusBadgeProps {
  status: ParseRun["status"];
  className?: string;
}

export function ParseStatusBadge({ status, className }: ParseStatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  );
}
