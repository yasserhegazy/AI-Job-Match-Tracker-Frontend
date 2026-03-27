"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FileText, Trash2 } from "lucide-react";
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
  GenerateCoverLetterButton,
  ToneSelector,
  useCoverLetters,
  type GenerateCoverLetterRequest,
} from "@/features/generation";
import { generateCoverLetterSchema } from "@/features/generation/schemas";

function statusVariant(status: string) {
  if (["completed", "draft"].includes(status)) return "success" as const;
  if (["processing", "queued", "pending"].includes(status)) {
    return "warning" as const;
  }
  if (status === "failed") return "danger" as const;
  return "secondary" as const;
}

export default function CoverLettersPage() {
  const { toast } = useToast();
  const {
    coverLetters,
    loading,
    deleting,
    error,
    fetchCoverLetters,
    deleteCoverLetter,
    setCoverLetters,
  } = useCoverLetters();

  const [jobId, setJobId] = useState("");
  const [form, setForm] = useState<GenerateCoverLetterRequest>({
    baseResumeId: "",
    tone: "professional",
    additionalInstructions: "",
  });
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    fetchCoverLetters();
  }, [fetchCoverLetters]);

  const validPayload = useMemo(() => {
    const parsed = generateCoverLetterSchema.safeParse(form);
    if (!parsed.success) return null;
    return parsed.data;
  }, [form]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Cover Letters</h1>
        <p className="text-sm text-muted mt-1">
          Generate and edit role-specific cover letters with autosave.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Generate a cover letter</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="cl-job-id">Job ID</Label>
              <Input
                id="cl-job-id"
                value={jobId}
                onChange={(e) => setJobId(e.target.value)}
                placeholder="job_123"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cl-base-resume-id">Base Resume ID</Label>
              <Input
                id="cl-base-resume-id"
                value={form.baseResumeId}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, baseResumeId: e.target.value }))
                }
                placeholder="resume_1"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="cl-tone">Tone</Label>
              <ToneSelector
                id="cl-tone"
                value={form.tone}
                onChange={(tone) => setForm((prev) => ({ ...prev, tone }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cl-notes">Additional Instructions</Label>
              <Input
                id="cl-notes"
                value={form.additionalInstructions}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    additionalInstructions: e.target.value,
                  }))
                }
                placeholder="Highlight backend ownership and teamwork"
              />
            </div>
          </div>

          {formError ? <FormMessage>{formError}</FormMessage> : null}

          <div className="flex items-center gap-2">
            <GenerateCoverLetterButton
              jobId={jobId}
              data={validPayload || { baseResumeId: form.baseResumeId }}
              disabled={!validPayload}
              onGenerated={(created) => {
                setCoverLetters((prev) => [created, ...prev]);
                toast("Cover letter added", "success");
              }}
            />
            <Button
              variant="secondary"
              onClick={() => {
                const parsed = generateCoverLetterSchema.safeParse(form);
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

      {loading && coverLetters.length === 0 ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="h-20 w-full" />
          ))}
        </div>
      ) : coverLetters.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="mx-auto h-10 w-10 text-muted mb-3" />
            <h3 className="font-semibold text-lg">No cover letters yet</h3>
            <p className="text-sm text-muted mt-1">
              Generate a cover letter to tailor your application message.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {coverLetters.map((letter) => (
            <Card key={letter.id} className="p-0">
              <CardContent className="px-4 py-3">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{letter.title}</p>
                    <p className="text-xs text-muted mt-0.5 truncate">
                      tone: {letter.tone} · updated {new Date(letter.updatedAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusVariant(letter.status)}>{letter.status}</Badge>
                    <Button asChild size="sm" variant="secondary">
                      <Link href={`/dashboard/cover-letters/${letter.id}`}>Open</Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={deleting}
                      onClick={async () => {
                        const ok = await deleteCoverLetter(letter.id);
                        if (ok) toast("Cover letter deleted", "success");
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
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
