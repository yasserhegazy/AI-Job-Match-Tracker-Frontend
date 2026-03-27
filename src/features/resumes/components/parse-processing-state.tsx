import { Card, CardContent, LoadingSpinner } from "@/shared/ui";
import { Sparkles } from "lucide-react";

interface ParseProcessingStateProps {
  className?: string;
}

export function ParseProcessingState({ className }: ParseProcessingStateProps) {
  return (
    <Card className={className}>
      <CardContent className="py-10 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 animate-pulse">
              <Sparkles className="h-7 w-7 text-primary" />
            </div>
            <LoadingSpinner
              size="sm"
              className="absolute -bottom-1 -right-1"
            />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-foreground">
              Parsing your resume...
            </h3>
            <p className="text-sm text-muted">
              This usually takes a few seconds. We&apos;ll extract skills,
              experience, and more.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
