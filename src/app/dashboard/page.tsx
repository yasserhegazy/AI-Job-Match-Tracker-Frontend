"use client";

import {
  DashboardOverview,
  MatchScoreDistribution,
  PipelineStats,
  QuickActions,
  RecentActivity,
  ResumeImprovementInsights,
  SkillGapTrends,
  useDashboardOverview,
  useResumeInsights,
  useSkillGapTrends,
} from "@/features/dashboard";

export default function DashboardPage() {
  const {
    overview,
    loading: overviewLoading,
    error: overviewError,
  } = useDashboardOverview();
  const {
    trends,
    loading: trendsLoading,
    error: trendsError,
  } = useSkillGapTrends();
  const {
    insights,
    pipelineStats,
    loading: insightsLoading,
    error: insightsError,
  } = useResumeInsights();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted mt-1">
          Track your progress, match quality, and resume optimization opportunities.
        </p>
      </div>

      <DashboardOverview
        metrics={overview?.kpis ?? []}
        loading={overviewLoading}
        error={overviewError}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <MatchScoreDistribution
          buckets={overview?.matchScoreDistribution ?? []}
          loading={overviewLoading}
          error={overviewError}
        />
        <PipelineStats
          pipelineStats={pipelineStats}
          loading={insightsLoading}
          error={insightsError}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SkillGapTrends
            trends={trends}
            loading={trendsLoading}
            error={trendsError}
          />
        </div>
        <QuickActions
          actions={overview?.quickActions ?? []}
          loading={overviewLoading}
          error={overviewError}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ResumeImprovementInsights
          insights={insights}
          loading={insightsLoading}
          error={insightsError}
        />
        <RecentActivity
          activities={overview?.recentActivity ?? []}
          loading={overviewLoading}
          error={overviewError}
        />
      </div>
    </div>
  );
}
