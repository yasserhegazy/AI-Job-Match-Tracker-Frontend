import { z } from "zod/v4";

export const resumeUploadSchema = z.object({
  title: z.string().max(255).optional(),
});

export type ResumeUploadFormData = z.infer<typeof resumeUploadSchema>;

export const parsedSkillSchema = z.object({
  name: z.string().min(1).max(100),
});

export const parsedExperienceSchema = z.object({
  company_name: z.string().max(255),
  title: z.string().max(255),
  start_date: z.string(),
  end_date: z.string(),
  is_current: z.boolean(),
  description: z.string(),
});

export const parsedEducationSchema = z.object({
  institution_name: z.string().max(255),
  degree_name: z.string().max(255),
  field_of_study: z.string().max(255),
  start_date: z.string(),
  end_date: z.string(),
});

export const parsedProjectSchema = z.object({
  name: z.string().max(255),
  description: z.string(),
  repo_url: z.string(),
});

export const parsedDataSchema = z.object({
  summary: z.string(),
  skills: z.array(parsedSkillSchema),
  experiences: z.array(parsedExperienceSchema),
  education: z.array(parsedEducationSchema),
  projects: z.array(parsedProjectSchema),
});
