"use client";

import { Button } from "@/shared/ui";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import { useToast } from "@/shared/ui/toast";
import { useGenerateResumeVersion } from "../hooks/use-generate-resume-version";
import type { GenerateResumeVersionRequest, ResumeVersionSummary } from "../types";

interface GenerateResumeButtonProps {
  jobId: string;
  data: GenerateResumeVersionRequest;
  disabled?: boolean;
  onGenerated?: (version: ResumeVersionSummary) => void;
}

export function GenerateResumeButton({
  jobId,
  data,
  disabled,
  onGenerated,
}: GenerateResumeButtonProps) {
  const { toast } = useToast();
  const { generateResumeVersion, loading } = useGenerateResumeVersion();

  const handleClick = async () => {
    const created = await generateResumeVersion(jobId, data);
    if (created) {
      toast("Resume version generation started", "success");
      onGenerated?.(created);
    } else {
      toast("Failed to generate resume version", "error");
    }
  };

  return (
    <Button onClick={handleClick} disabled={disabled || loading || !jobId}>
      {loading ? <LoadingSpinner className="h-4 w-4" /> : null}
      Generate Resume Version
    </Button>
  );
}
