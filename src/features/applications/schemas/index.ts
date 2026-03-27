import { z } from "zod/v4";

export const createApplicationSchema = z.object({
  companyName: z.string().min(1, "Company name is required").max(255),
  jobTitle: z.string().min(1, "Job title is required").max(255),
  status: z.string().min(1).optional(),
  location: z.string().max(255).optional(),
  jobUrl: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  salaryRange: z.string().max(255).optional(),
  appliedAt: z.iso.datetime().optional(),
  source: z.string().max(255).optional(),
});

export const updateApplicationSchema = createApplicationSchema.partial();

export const updateApplicationStatusSchema = z.object({
  status: z.string().min(1, "Status is required"),
});

export const createApplicationNoteSchema = z.object({
  content: z.string().trim().min(1, "Note cannot be empty").max(5000),
});

export const updateApplicationNoteSchema = createApplicationNoteSchema;

export type CreateApplicationFormData = z.infer<typeof createApplicationSchema>;
export type UpdateApplicationFormData = z.infer<typeof updateApplicationSchema>;
export type UpdateApplicationStatusFormData = z.infer<
  typeof updateApplicationStatusSchema
>;
export type CreateApplicationNoteFormData = z.infer<
  typeof createApplicationNoteSchema
>;
