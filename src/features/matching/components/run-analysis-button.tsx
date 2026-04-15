"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Button, Card, CardContent, Input, Label } from "@/shared/ui";
import { useToast } from "@/shared/ui/toast";
import { useRunAnalysis } from "../hooks/use-run-analysis";
import { runAnalysisSchema } from "../schemas";
import type { RunAnalysisResponse } from "../types";

interface RunAnalysisButtonProps {
  onCompleted?: (result: RunAnalysisResponse) => void;
}

export function RunAnalysisButton({ onCompleted }: RunAnalysisButtonProps) {
  const [jobId, setJobId] = useState("");
  const [baseResumeId, setBaseResumeId] = useState("");
  const [forceRegenerate, setForceRegenerate] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const { runAnalysis, running } = useRunAnalysis();
  const { toast } = useToast();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!jobId.trim()) {
      setFormError("Job ID is required.");
      return;
    }

    const parsed = runAnalysisSchema.safeParse({
      baseResumeId: baseResumeId.trim(),
      forceRegenerate,
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message || "Invalid input");
      return;
    }

    const response = await runAnalysis(jobId.trim(), parsed.data);
    if (!response) {
      toast("Failed to start analysis", "error");
      return;
    }

    toast("Analysis started", "success");
    onCompleted?.(response);
  };

  return (
    <Card>
      <CardContent className="py-5">
        <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-4">
          <div className="space-y-1 md:col-span-1">
            <Label htmlFor="jobId">Job ID</Label>
            <Input
              id="jobId"
              placeholder="job_123"
              value={jobId}
              onChange={(e) => setJobId(e.target.value)}
            />
          </div>

          <div className="space-y-1 md:col-span-1">
            <Label htmlFor="baseResumeId">Base Resume ID</Label>
            <Input
              id="baseResumeId"
              placeholder="resume_1"
              value={baseResumeId}
              onChange={(e) => setBaseResumeId(e.target.value)}
            />
          </div>

          <div className="flex items-end md:col-span-1">
            <label className="flex items-center gap-2 text-sm text-foreground">
              <input
                type="checkbox"
                checked={forceRegenerate}
                onChange={(e) => setForceRegenerate(e.target.checked)}
                className="rounded border-border"
              />
              Force regenerate
            </label>
          </div>

          <div className="flex items-end md:col-span-1">
            <Button type="submit" loading={running} className="w-full">
              Run analysis
            </Button>
          </div>
        </form>

        {formError && <p className="mt-3 text-sm text-danger">{formError}</p>}
      </CardContent>
    </Card>
  );
}
