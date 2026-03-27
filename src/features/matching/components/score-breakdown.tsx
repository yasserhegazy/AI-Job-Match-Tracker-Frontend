import { Card, CardContent, CardHeader, CardTitle, Progress } from "@/shared/ui";
import type { AnalysisScoreComponent } from "../types";

function toLabel(component: string) {
  return component
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

interface ScoreBreakdownProps {
  components: AnalysisScoreComponent[];
}

export function ScoreBreakdown({ components }: ScoreBreakdownProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Score Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        {components.length === 0 ? (
          <p className="text-sm text-muted">No score breakdown is available yet.</p>
        ) : (
          <ul className="space-y-4">
            {components.map((item, index) => {
              const key = item.id ?? `${item.component ?? item.componentName ?? "component"}-${index}`;
              const componentName = item.componentName ?? item.component ?? "component";
              const value = Math.max(0, Math.min(item.score, 100));
              return (
                <li key={key} className="space-y-2">
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="font-medium text-foreground">{toLabel(componentName)}</span>
                    <span className="text-muted">{Math.round(item.score)}%</span>
                  </div>
                  <Progress value={value} className="h-1.5" />
                  {item.explanationText && (
                    <p className="text-xs text-muted">{item.explanationText}</p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
