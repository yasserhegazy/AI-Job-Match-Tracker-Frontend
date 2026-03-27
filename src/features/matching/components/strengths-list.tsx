import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui";
import type { AnalysisStrength } from "../types";

interface StrengthsListProps {
  strengths: AnalysisStrength[];
}

export function StrengthsList({ strengths }: StrengthsListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Strengths</CardTitle>
      </CardHeader>
      <CardContent>
        {strengths.length === 0 ? (
          <p className="text-sm text-muted">No strengths available yet.</p>
        ) : (
          <ul className="space-y-3">
            {strengths.map((strength) => (
              <li key={strength.id} className="rounded-md border border-border p-3 text-sm">
                {strength.strengthText}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
