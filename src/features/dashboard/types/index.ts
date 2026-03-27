export interface DashboardKpi {
  key: string;
  label: string;
  value: number;
  deltaPct?: number;
}

export interface MatchScoreBucket {
  rangeLabel: string;
  count: number;
}

export interface DashboardActivity {
  id: string;
  title: string;
  description?: string;
  occurredAt: string;
  type?: string;
}

export interface DashboardAction {
  id: string;
  label: string;
  href: string;
  description?: string;
}

export interface DashboardOverview {
  kpis: DashboardKpi[];
  matchScoreDistribution: MatchScoreBucket[];
  recentActivity: DashboardActivity[];
  quickActions: DashboardAction[];
}

export interface SkillGapPoint {
  period: string;
  missingSkills: number;
  coveredSkills: number;
}

export interface SkillGapTrendsResponse {
  trends: SkillGapPoint[];
}

export interface ResumeInsight {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
}

export interface ResumeInsightsResponse {
  insights: ResumeInsight[];
}

export interface PipelineStageStat {
  stage: string;
  count: number;
}

export interface DashboardPipelineStats {
  totalApplications: number;
  activeInterviews: number;
  offers: number;
  rejected: number;
  stageBreakdown: PipelineStageStat[];
}
