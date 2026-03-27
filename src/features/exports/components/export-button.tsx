"use client";

import { Download } from "lucide-react";
import { Button } from "@/shared/ui";
import { useToast } from "@/shared/ui/toast";
import { useExport } from "../hooks/use-export";
import type { ExportRequestPayload } from "../types";

interface ExportButtonProps {
  payload: ExportRequestPayload;
  disabled?: boolean;
  onRequested?: (taskId: string) => void;
}

export function ExportButton({ payload, disabled, onRequested }: ExportButtonProps) {
  const { toast } = useToast();
  const { loading, requestExport } = useExport();

  const handleClick = async () => {
    const taskId = await requestExport(payload);
    if (!taskId) {
      toast("Failed to start export", "error");
      return;
    }

    toast("Export started", "success");
    onRequested?.(taskId);
  };

  return (
    <Button onClick={handleClick} disabled={disabled || loading}>
      <Download className="h-4 w-4" />
      {loading ? "Starting..." : "Export"}
    </Button>
  );
}
