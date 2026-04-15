import { z } from "zod/v4";

export const coverLetterToneSchema = z.enum([
  "formal",
  "professional",
  "confident",
  "conversational",
  "enthusiastic",
]);

export const generateResumeVersionSchema = z.object({
  baseResumeId: z.string().min(1, "Base resume is required."),
  analysisId: z.string().optional(),
  template: z.string().optional(),
});

export const generateCoverLetterSchema = z.object({
  baseResumeId: z.string().min(1, "Base resume is required."),
  tone: coverLetterToneSchema.optional().default("professional"),
  additionalInstructions: z.string().optional(),
});

export type GenerateResumeVersionFormData = z.infer<
  typeof generateResumeVersionSchema
>;
export type GenerateCoverLetterFormData = z.infer<
  typeof generateCoverLetterSchema
>;
