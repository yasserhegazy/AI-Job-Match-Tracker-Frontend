"use client";

import { use, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import {
  ExportButton,
  ExportFormatSelector,
  ExportStatusIndicator,
  useExport,
  useExportStatus,
  type ExportFormat,
} from "@/features/exports";
import { Card, CardContent, Button, FormMessage, Label } from "@/shared/ui";
import { useToast } from "@/shared/ui/toast";

function toFileName(letterId: string, format: ExportFormat) {
  return `cover_letter_${letterId}.${format}`;
}

export default function CoverLetterDetailPage({
  params,
}: {
  params: Promise<{ letterId: string }>;
}) {
  const { letterId } = use(params);
  const { toast } = useToast();
  const [format, setFormat] = useState<ExportFormat>("pdf");
  const [taskId, setTaskId] = useState<string | null>(null);
  const { status, error: statusError } = useExportStatus({ taskId, enabled: !!taskId });
  const { downloadExport, downloading } = useExport();
  const handledTaskRef = useRef<string | null>(null);

  useEffect(() => {
    if (!status || handledTaskRef.current === status.id) return;

    if (status.status === "failed") {
      handledTaskRef.current = status.id;
      toast("Cover letter export failed", "error");
    }

    if (status.status === "completed" && (status.artifactId || status.downloadUrl)) {
      handledTaskRef.current = status.id;
      void (async () => {
        const ok = await downloadExport(
          {
            artifactId: status.artifactId ?? undefined,
            url: status.downloadUrl ?? undefined,
          },
          toFileName(letterId, format),
        );
        toast(ok ? "Cover letter export downloaded" : "Failed to download export", ok ? "success" : "error");
      })();
    }
  }, [downloadExport, format, letterId, status, toast]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link
          href="/dashboard/resumes"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
        <h1 className="text-2xl font-bold">Cover Letter</h1>
        <p className="text-sm text-muted">ID: {letterId}</p>
      </div>

      <Card>
        <CardContent className="space-y-4 py-5">
          <div className="flex items-center gap-2 text-foreground">
            <FileText className="h-5 w-5" />
            <h2 className="font-semibold">Export this cover letter</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-[220px_1fr] sm:items-end">
            <div className="space-y-2">
              <Label htmlFor="cover-letter-export-format">Format</Label>
              <ExportFormatSelector
                id="cover-letter-export-format"
                value={format}
                onChange={setFormat}
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ExportButton
                payload={{
                  resourceType: "cover_letter",
                  resourceId: letterId,
                  format,
                }}
                onRequested={(nextTaskId) => setTaskId(nextTaskId)}
              />
              <Button
                variant="secondary"
                disabled={
                  downloading ||
                  status?.status !== "completed" ||
                  (!status.artifactId && !status.downloadUrl)
                }
                onClick={async () => {
                  if (!status) return;
                  const ok = await downloadExport(
                    {
                      artifactId: status.artifactId ?? undefined,
                      url: status.downloadUrl ?? undefined,
                    },
                    toFileName(letterId, format),
                  );
                  toast(ok ? "Export downloaded" : "Failed to download export", ok ? "success" : "error");
                }}
              >
                {downloading ? "Downloading..." : "Download Export"}
              </Button>
              <ExportStatusIndicator status={status ?? undefined} />
            </div>
          </div>

          {statusError ? <FormMessage>{statusError}</FormMessage> : null}
        </CardContent>
      </Card>
    </div>
  );
}
