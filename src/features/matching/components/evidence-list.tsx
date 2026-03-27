import { Button, Card, CardContent, CardHeader, CardTitle } from "@/shared/ui";
import type { AnalysisEvidenceItem } from "../types";

interface EvidenceListProps {
  evidence: AnalysisEvidenceItem[];
  onSelect: (item: AnalysisEvidenceItem) => void;
}

export function EvidenceList({ evidence, onSelect }: EvidenceListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Evidence</CardTitle>
      </CardHeader>
      <CardContent>
        {evidence.length === 0 ? (
          <p className="text-sm text-muted">No evidence available yet.</p>
        ) : (
          <ul className="space-y-3">
            {evidence.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelect(item)}
                  className="w-full rounded-md border border-border p-3 text-left hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-foreground">
                      {item.excerptText?.slice(0, 120) || "No excerpt available"}
                    </p>
                    <Button variant="ghost" size="sm" className="shrink-0">
                      View
                    </Button>
                  </div>
                  <p className="mt-2 text-xs text-muted">
                    {item.evidenceSource} • {item.sourceEntityType}
                    {typeof item.confidenceScore === "number"
                      ? ` • ${Math.round(item.confidenceScore)}% confidence`
                      : ""}
                  </p>
                </button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
