import { Card, CardContent } from "@/shared/ui/card";
import { Sparkles } from "lucide-react";

export function AllSetBanner() {
  return (
    <Card className="border-dashed">
      <CardContent className="py-8 text-center">
        <Sparkles className="mx-auto h-8 w-8 text-primary/40 mb-3" />
        <p className="text-sm font-medium text-muted">You&apos;re all set!</p>
        <p className="text-xs text-muted mt-1">
          Job tracking and AI match analysis are coming soon.
        </p>
      </CardContent>
    </Card>
  );
}
