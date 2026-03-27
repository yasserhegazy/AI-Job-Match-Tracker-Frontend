import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Skeleton } from "@/shared/feedback/skeleton";
import type { SkillGapPoint } from "../types";

interface SkillGapTrendsProps {
  trends: SkillGapPoint[];
  loading?: boolean;
  error?: string | null;
}

function SkillGapSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-5 w-32" />
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-40 w-full" />
      </CardContent>
    </Card>
  );
}

export function SkillGapTrends({ trends, loading, error }: SkillGapTrendsProps) {
  if (loading) return <SkillGapSkeleton />;

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Skill gap trends</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-foreground">Could not load trend data.</p>
          <p className="text-xs text-muted mt-1">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (trends.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Skill gap trends</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted">
            Not enough activity yet. Skill trends will appear as you analyze jobs.
          </p>
        </CardContent>
      </Card>
    );
  }

  const maxValue = Math.max(
    ...trends.flatMap((point) => [point.coveredSkills, point.missingSkills]),
    1,
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Skill gap trends</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trends.map((point) => {
            const coveredPct = Math.round((point.coveredSkills / maxValue) * 100);
            const missingPct = Math.round((point.missingSkills / maxValue) * 100);
            return (
              <div key={point.period}>
                <p className="mb-2 text-xs font-medium text-muted">{point.period}</p>
                <div className="space-y-2">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs text-muted">
                      <span>Covered skills</span>
                      <span>{point.coveredSkills}</span>
                    </div>
                    <div className="h-2 rounded-full bg-elevated">
                      <div
                        className="h-2 rounded-full bg-success"
                        style={{ width: `${Math.max(8, coveredPct)}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs text-muted">
                      <span>Missing skills</span>
                      <span>{point.missingSkills}</span>
                    </div>
                    <div className="h-2 rounded-full bg-elevated">
                      <div
                        className="h-2 rounded-full bg-warning"
                        style={{ width: `${Math.max(8, missingPct)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
