import { z } from "zod/v4";

export const dashboardKpiSchema = z.object({
  key: z.string(),
  label: z.string(),
  value: z.number(),
  deltaPct: z.number().optional(),
});

export const matchScoreBucketSchema = z.object({
  rangeLabel: z.string(),
  count: z.number(),
});

export const dashboardActivitySchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().optional(),
  occurredAt: z.string(),
  type: z.string().optional(),
});

export const dashboardActionSchema = z.object({
  id: z.string(),
  label: z.string(),
  href: z.string(),
  description: z.string().optional(),
});

export const dashboardOverviewSchema = z.object({
  kpis: z.array(dashboardKpiSchema).default([]),
  matchScoreDistribution: z.array(matchScoreBucketSchema).default([]),
  recentActivity: z.array(dashboardActivitySchema).default([]),
  quickActions: z.array(dashboardActionSchema).default([]),
});

export const skillGapPointSchema = z.object({
  period: z.string(),
  missingSkills: z.number(),
  coveredSkills: z.number(),
});

export const skillGapTrendsSchema = z.object({
  trends: z.array(skillGapPointSchema).default([]),
});

export const resumeInsightSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  priority: z.enum(["high", "medium", "low"]),
});

export const resumeInsightsSchema = z.object({
  insights: z.array(resumeInsightSchema).default([]),
});

export const pipelineStageStatSchema = z.object({
  stage: z.string(),
  count: z.number(),
});

export const dashboardPipelineStatsSchema = z.object({
  totalApplications: z.number().default(0),
  activeInterviews: z.number().default(0),
  offers: z.number().default(0),
  rejected: z.number().default(0),
  stageBreakdown: z.array(pipelineStageStatSchema).default([]),
});
