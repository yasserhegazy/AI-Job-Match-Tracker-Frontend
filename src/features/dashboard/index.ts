export { dashboardService } from "./api/dashboard.service";
export { useDashboardOverview } from "./hooks/use-dashboard-overview";
export { useSkillGapTrends } from "./hooks/use-skill-gap-trends";
export { useResumeInsights } from "./hooks/use-resume-insights";

export { DashboardOverview } from "./components/dashboard-overview";
export { PipelineStats } from "./components/pipeline-stats";
export { MatchScoreDistribution } from "./components/match-score-distribution";
export { SkillGapTrends } from "./components/skill-gap-trends";
export { ResumeImprovementInsights } from "./components/resume-improvement-insights";
export { RecentActivity } from "./components/recent-activity";
export { QuickActions } from "./components/quick-actions";

export type * from "./types";
