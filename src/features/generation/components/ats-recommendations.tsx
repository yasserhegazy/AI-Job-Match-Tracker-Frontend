import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/shared/ui";
import type { ATSRecommendation } from "../types";

interface ATSRecommendationsProps {
  recommendations: ATSRecommendation[];
}

export function ATSRecommendations({ recommendations }: ATSRecommendationsProps) {
  if (recommendations.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">ATS Recommendations</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {recommendations.map((item, index) => (
          <div
            key={item.id || `${item.title}-${index}`}
            className="rounded-lg border border-border bg-background p-3"
          >
            <div className="flex items-center justify-between gap-3">
              <h4 className="text-sm font-semibold">{item.title}</h4>
              {item.priority && (
                <Badge
                  variant={
                    item.priority === "high"
                      ? "danger"
                      : item.priority === "medium"
                        ? "warning"
                        : "secondary"
                  }
                >
                  {item.priority}
                </Badge>
              )}
            </div>
            <p className="mt-1 text-sm text-muted">{item.description}</p>
            {item.keywords?.length ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {item.keywords.map((keyword) => (
                  <Badge key={keyword} variant="outline">
                    {keyword}
                  </Badge>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
