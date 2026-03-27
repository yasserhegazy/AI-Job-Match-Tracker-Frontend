"use client";

import { Button } from "@/shared/ui";
import { Sparkles, RotateCcw } from "lucide-react";

interface ParseActionButtonProps {
  parsingStatus: string;
  onParse: () => void;
  loading?: boolean;
  className?: string;
}

export function ParseActionButton({
  parsingStatus,
  onParse,
  loading = false,
  className,
}: ParseActionButtonProps) {
  if (parsingStatus === "processing") {
    return (
      <Button
        variant="secondary"
        size="sm"
        disabled
        loading
        className={className}
      >
        Parsing...
      </Button>
    );
  }

  if (parsingStatus === "failed") {
    return (
      <Button
        variant="secondary"
        size="sm"
        onClick={onParse}
        loading={loading}
        className={className}
      >
        <RotateCcw className="h-4 w-4" />
        Retry Parse
      </Button>
    );
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={onParse}
      loading={loading}
      className={className}
    >
      <Sparkles className="h-4 w-4" />
      Parse Resume
    </Button>
  );
}
