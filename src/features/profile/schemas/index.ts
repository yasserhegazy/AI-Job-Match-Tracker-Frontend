import { z } from "zod/v4";

export const profileBasicsSchema = z.object({
  fullName: z.string().min(1, "Full name is required.").max(255),
  headline: z.string().max(200).optional().default(""),
  summary: z.string().max(2000).optional().default(""),
  locationText: z.string().max(200).optional().default(""),
  countryCode: z.string().max(3).optional().default(""),
  yearsOfExperience: z.coerce.number().min(0).max(50).nullable().optional(),
  workModePreference: z.string().optional().default(""),
  linkedinUrl: z
    .url("Please enter a valid URL.")
    .or(z.literal(""))
    .optional()
    .default(""),
  githubUrl: z
    .url("Please enter a valid URL.")
    .or(z.literal(""))
    .optional()
    .default(""),
  portfolioUrl: z
    .url("Please enter a valid URL.")
    .or(z.literal(""))
    .optional()
    .default(""),
});

export type ProfileBasicsFormData = z.infer<typeof profileBasicsSchema>;

export const targetRoleSchema = z.object({
  roleName: z.string().min(1, "Role name is required.").max(100),
  priority: z.coerce.number().min(1).max(5).optional(),
});

export type TargetRoleFormData = z.infer<typeof targetRoleSchema>;

export const experienceSchema = z.object({
  companyName: z.string().min(1, "Company name is required.").max(200),
  title: z.string().min(1, "Job title is required.").max(200),
  employmentType: z.string().optional().default(""),
  locationText: z.string().max(200).optional().default(""),
  startDate: z.string().optional().default(""),
  endDate: z.string().optional().nullable().default(null),
  isCurrent: z.boolean().optional().default(false),
  description: z.string().max(3000).optional().default(""),
});

export type ExperienceFormData = z.infer<typeof experienceSchema>;

export const educationSchema = z.object({
  institutionName: z.string().min(1, "Institution name is required.").max(200),
  degreeName: z.string().max(200).optional().default(""),
  fieldOfStudy: z.string().max(200).optional().default(""),
  startDate: z.string().optional().default(""),
  endDate: z.string().optional().nullable().default(null),
  gradeText: z.string().max(50).optional().default(""),
  description: z.string().max(2000).optional().default(""),
});

export type EducationFormData = z.infer<typeof educationSchema>;

export const projectSchema = z.object({
  name: z.string().min(1, "Project name is required.").max(200),
  description: z.string().max(2000).optional().default(""),
  repoUrl: z
    .url("Please enter a valid URL.")
    .or(z.literal(""))
    .optional()
    .default(""),
  demoUrl: z
    .url("Please enter a valid URL.")
    .or(z.literal(""))
    .optional()
    .default(""),
  startDate: z.string().optional().default(""),
  endDate: z.string().optional().nullable().default(null),
});

export type ProjectFormData = z.infer<typeof projectSchema>;
