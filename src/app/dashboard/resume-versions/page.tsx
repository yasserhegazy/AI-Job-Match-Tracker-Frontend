"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FileText } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@/shared/ui";
import { FormMessage } from "@/shared/ui/form-message";
import { useToast } from "@/shared/ui/toast";
import { Skeleton } from "@/shared/feedback/skeleton";
import {
  GenerateResumeButton,
  useResumeVersions,
  type GenerateResumeVersionRequest,
} from "@/features/generation";
import { generateResumeVersionSchema } from "@/features/generation/schemas";

function statusVariant(status: string) {
  if (["completed", "draft"].includes(status)) return "success" as const;
  if (["processing", "queued", "pending"].includes(status)) {
    return "warning" as const;
  }
  if (status === "failed") return "danger" as const;
  return "secondary" as const;
}

export default function ResumeVersionsPage() {
  const { toast } = useToast();
  const { resumeVersions, loading, error, fetchResumeVersions, setResumeVersions } =
    useResumeVersions();

  const [jobId, setJobId] = useState("");
  const [form, setForm] = useState<GenerateResumeVersionRequest>({
    baseResumeId: "",
    analysisId: "",
    template: "modern_ats_v1",
  });
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    fetchResumeVersions();
  }, [fetchResumeVersions]);

  const validPayload = useMemo(() => {
    const parsed = generateResumeVersionSchema.safeParse(form);
    if (!parsed.success) return null;
    return parsed.data;
  }, [form]);

  const handleGenerated = async () => {
    await fetchResumeVersions();
    toast("Resume versions refreshed", "success");
  };

  const appendGenerated = (item: (typeof resumeVersions)[number]) => {
    setResumeVersions((prev) => [item, ...prev]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Resume Versions</h1>
        <p className="text-sm text-muted mt-1">
          Generate and edit tailored resume versions for each application.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Generate a new version</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="job-id">Job ID</Label>
              <Input
                id="job-id"
                value={jobId}
                onChange={(e) => setJobId(e.target.value)}
                placeholder="job_123"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="base-resume-id">Base Resume ID</Label>
              <Input
                id="base-resume-id"
                value={form.baseResumeId}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, baseResumeId: e.target.value }))
                }
                placeholder="resume_1"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="analysis-id">Analysis ID (optional)</Label>
              <Input
                id="analysis-id"
                value={form.analysisId}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, analysisId: e.target.value }))
                }
                placeholder="analysis_789"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="template">Template</Label>
              <Input
                id="template"
                value={form.template}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, template: e.target.value }))
                }
                placeholder="modern_ats_v1"
              />
            </div>
          </div>

          {formError ? <FormMessage>{formError}</FormMessage> : null}

          <div className="flex items-center gap-2">
            <GenerateResumeButton
              jobId={jobId}
              data={validPayload || { baseResumeId: form.baseResumeId }}
              disabled={!validPayload}
              onGenerated={(created) => {
                appendGenerated(created);
                void handleGenerated();
              }}
            />
            <Button
              variant="secondary"
              onClick={() => {
                const parsed = generateResumeVersionSchema.safeParse(form);
                if (!parsed.success) {
                  setFormError(parsed.error.issues[0]?.message || "Invalid input");
                  return;
                }
                setFormError(null);
              }}
            >
              Validate Inputs
            </Button>
          </div>
        </CardContent>
      </Card>

      {loading && resumeVersions.length === 0 ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="h-20 w-full" />
          ))}
        </div>
      ) : resumeVersions.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="mx-auto h-10 w-10 text-muted mb-3" />
            <h3 className="font-semibold text-lg">No resume versions yet</h3>
            <p className="text-sm text-muted mt-1">
              Generate your first tailored version to start editing.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {resumeVersions.map((version) => (
            <Card key={version.id} className="p-0">
              <CardContent className="px-4 py-3">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{version.title}</p>
                    <p className="text-xs text-muted mt-0.5 truncate">
                      {version.id} · updated {new Date(version.updatedAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusVariant(version.status)}>{version.status}</Badge>
                    <Button asChild size="sm" variant="secondary">
                      <Link href={`/dashboard/resume-versions/${version.id}`}>
                        Open
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {error ? <FormMessage>{error}</FormMessage> : null}
    </div>
  );
}
