import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/shared/ui";
import type { AnalysisGap } from "../types";

interface GapsListProps {
  gaps: AnalysisGap[];
}

export function GapsList({ gaps }: GapsListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Gaps</CardTitle>
      </CardHeader>
      <CardContent>
        {gaps.length === 0 ? (
          <p className="text-sm text-muted">No gaps found.</p>
        ) : (
          <ul className="space-y-3">
            {gaps.map((gap) => (
              <li key={gap.id} className="rounded-md border border-border p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium">{gap.gapText}</span>
                  {gap.severity && (
                    <Badge variant={gap.severity === "high" ? "danger" : "warning"}>
                      {gap.severity}
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted">Type: {gap.gapType}</p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
