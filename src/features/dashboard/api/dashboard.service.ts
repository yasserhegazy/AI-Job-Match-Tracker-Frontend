import { httpClient } from "@/core/api/http-client";
import {
  dashboardOverviewSchema,
  skillGapTrendsSchema,
  resumeInsightsSchema,
  dashboardPipelineStatsSchema,
} from "../schemas";
import type {
  DashboardOverview,
  SkillGapTrendsResponse,
  ResumeInsightsResponse,
  DashboardPipelineStats,
} from "../types";

export const dashboardService = {
  async getOverview() {
    const data = await httpClient<DashboardOverview>("/dashboard/overview");
    return dashboardOverviewSchema.parse(data);
  },

  async getSkillGapTrends() {
    const data = await httpClient<SkillGapTrendsResponse>(
      "/dashboard/skill-gap-trends",
    );
    return skillGapTrendsSchema.parse(data);
  },

  async getResumeInsights() {
    const data = await httpClient<ResumeInsightsResponse>(
      "/dashboard/resume-insights",
    );
    return resumeInsightsSchema.parse(data);
  },

  async getPipelineStats() {
    const data = await httpClient<DashboardPipelineStats>(
      "/dashboard/pipeline-stats",
    );
    return dashboardPipelineStatsSchema.parse(data);
  },
};
