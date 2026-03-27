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

function toFileName(versionId: string, format: ExportFormat) {
  return `resume_version_${versionId}.${format}`;
}

export default function ResumeVersionDetailPage({
  params,
}: {
  params: Promise<{ versionId: string }>;
}) {
  const { versionId } = use(params);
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
      toast("Resume version export failed", "error");
    }

    if (status.status === "completed" && (status.artifactId || status.downloadUrl)) {
      handledTaskRef.current = status.id;
      void (async () => {
        const ok = await downloadExport(
          {
            artifactId: status.artifactId ?? undefined,
            url: status.downloadUrl ?? undefined,
          },
          toFileName(versionId, format),
        );
        toast(ok ? "Resume version export downloaded" : "Failed to download export", ok ? "success" : "error");
      })();
    }
  }, [downloadExport, format, status, toast, versionId]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link
          href="/dashboard/resumes"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
        <h1 className="text-2xl font-bold">Resume Version</h1>
        <p className="text-sm text-muted">ID: {versionId}</p>
      </div>

      <Card>
        <CardContent className="space-y-4 py-5">
          <div className="flex items-center gap-2 text-foreground">
            <FileText className="h-5 w-5" />
            <h2 className="font-semibold">Export this resume version</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-[220px_1fr] sm:items-end">
            <div className="space-y-2">
              <Label htmlFor="resume-version-export-format">Format</Label>
              <ExportFormatSelector
                id="resume-version-export-format"
                value={format}
                onChange={setFormat}
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ExportButton
                payload={{
                  resourceType: "resume_version",
                  resourceId: versionId,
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
                    toFileName(versionId, format),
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
