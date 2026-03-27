import { z } from "zod/v4";

export const analysisStatusSchema = z.enum([
  "pending",
  "processing",
  "completed",
  "failed",
  "queued",
]);

export const runAnalysisSchema = z.object({
  baseResumeId: z.string().min(1, "Base resume is required."),
  forceRegenerate: z.boolean().optional().default(false),
});

export const listAnalysesParamsSchema = z.object({
  status: analysisStatusSchema.optional(),
  jobId: z.string().optional(),
  baseResumeId: z.string().optional(),
  limit: z.number().int().positive().optional(),
  offset: z.number().int().min(0).optional(),
});

export type RunAnalysisFormData = z.infer<typeof runAnalysisSchema>;
export type ListAnalysesParamsFormData = z.infer<typeof listAnalysesParamsSchema>;
