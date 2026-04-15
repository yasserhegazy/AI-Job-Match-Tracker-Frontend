import { Card, CardContent, CardHeader, CardTitle, Badge } from "@/shared/ui";
import type { ResumeVersionChange } from "../types";

interface ResumeVersionDiffProps {
  changes: ResumeVersionChange[];
}

export function ResumeVersionDiff({ changes }: ResumeVersionDiffProps) {
  if (!changes.length) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Change Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {changes.map((change, idx) => (
          <div
            key={change.id || `${change.changeType}-${idx}`}
            className="rounded-lg border border-border p-3"
          >
            <div className="flex items-center gap-2">
              <Badge variant="outline">{change.changeType}</Badge>
              {change.targetSection ? (
                <span className="text-xs text-muted">{change.targetSection}</span>
              ) : null}
            </div>
            {change.rationale ? (
              <p className="mt-2 text-sm text-muted">{change.rationale}</p>
            ) : null}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
