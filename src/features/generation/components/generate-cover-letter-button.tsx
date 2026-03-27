"use client";

import { Button } from "@/shared/ui";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";
import { useToast } from "@/shared/ui/toast";
import { useGenerateCoverLetter } from "../hooks/use-generate-cover-letter";
import type { CoverLetterSummary, GenerateCoverLetterRequest } from "../types";

interface GenerateCoverLetterButtonProps {
  jobId: string;
  data: GenerateCoverLetterRequest;
  disabled?: boolean;
  onGenerated?: (coverLetter: CoverLetterSummary) => void;
}

export function GenerateCoverLetterButton({
  jobId,
  data,
  disabled,
  onGenerated,
}: GenerateCoverLetterButtonProps) {
  const { toast } = useToast();
  const { generateCoverLetter, loading } = useGenerateCoverLetter();

  const handleClick = async () => {
    const created = await generateCoverLetter(jobId, data);
    if (created) {
      toast("Cover letter generation started", "success");
      onGenerated?.(created);
    } else {
      toast("Failed to generate cover letter", "error");
    }
  };

  return (
    <Button onClick={handleClick} disabled={disabled || loading || !jobId}>
      {loading ? <LoadingSpinner className="h-4 w-4" /> : null}
      Generate Cover Letter
    </Button>
  );
}
