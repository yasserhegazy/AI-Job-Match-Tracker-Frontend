import { z } from "zod/v4";

export const generateResumeVersionSchema = z.object({
  baseResumeId: z.string().min(1, "Base resume is required."),
  analysisId: z.string().optional(),
  template: z.string().max(100).optional(),
});

export type GenerateResumeVersionFormData = z.infer<
  typeof generateResumeVersionSchema
>;

export const updateResumeVersionSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  status: z.enum(["draft", "completed", "failed"]).optional(),
});

export const updateSectionSchema = z.object({
  title: z.string().max(255).nullable().optional(),
  contentText: z.string().max(10000).nullable().optional(),
  sortOrder: z.number().int().min(0).optional(),
});

export const coverLetterToneSchema = z.enum([
  "formal",
  "professional",
  "confident",
  "conversational",
  "enthusiastic",
]);

export const generateCoverLetterSchema = z.object({
  baseResumeId: z.string().min(1, "Base resume is required."),
  tone: coverLetterToneSchema.optional(),
  additionalInstructions: z.string().max(1500).optional(),
});

export type GenerateCoverLetterFormData = z.infer<
  typeof generateCoverLetterSchema
>;

export const updateCoverLetterSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  tone: coverLetterToneSchema.optional(),
  contentText: z.string().min(1).max(10000).optional(),
  status: z.enum(["draft", "completed", "failed"]).optional(),
});
