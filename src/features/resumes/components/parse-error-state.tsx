"use client";

import { useState } from "react";
import { Card, CardContent, Button } from "@/shared/ui";
import { AlertTriangle, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";

interface ParseErrorStateProps {
  errorMessage: string;
  onRetry: () => void;
  loading?: boolean;
  className?: string;
}

export function ParseErrorState({
  errorMessage,
  onRetry,
  loading = false,
  className,
}: ParseErrorStateProps) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <Card className={className}>
      <CardContent className="py-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-danger-light">
            <AlertTriangle className="h-6 w-6 text-danger" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-foreground">
              Parsing failed
            </h3>
            <p className="text-sm text-muted">
              We couldn&apos;t extract data from your resume. Try again or
              upload a different file.
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={onRetry}
            loading={loading}
          >
            <RotateCcw className="h-4 w-4" />
            Retry Parse
          </Button>
          {errorMessage && (
            <div className="w-full max-w-md">
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="inline-flex items-center gap-1 text-xs text-muted hover:text-foreground transition-colors"
              >
                Technical details
                {showDetails ? (
                  <ChevronUp className="h-3 w-3" />
                ) : (
                  <ChevronDown className="h-3 w-3" />
                )}
              </button>
              {showDetails && (
                <pre className="mt-2 rounded-md bg-elevated p-3 text-xs text-muted overflow-auto text-left">
                  {errorMessage}
                </pre>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
