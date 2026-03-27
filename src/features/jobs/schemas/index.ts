import { z } from "zod/v4";

const nullableString = z.string().nullable().optional().default(null);

export const createJobSchema = z
  .object({
    title: z.string().max(255).optional().default(""),
    sourceType: z.enum(["text", "url"]),
    sourceUrl: z
      .url("Please enter a valid URL.")
      .or(z.literal(""))
      .optional()
      .default(""),
    rawText: z.string().optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (data.sourceType === "text" && !data.rawText.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["rawText"],
        message: "Job description is required for text source.",
      });
    }

    if (data.sourceType === "url" && !data.sourceUrl.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["sourceUrl"],
        message: "Job URL is required for URL source.",
      });
    }
  });

export type CreateJobFormData = z.infer<typeof createJobSchema>;

export const jobSchema = z.object({
  id: z.string(),
  title: nullableString,
  companyName: nullableString,
  location: nullableString,
  workModel: z
    .enum(["remote", "hybrid", "onsite"])
    .nullable()
    .optional()
    .default(null),
  experienceLevel: z
    .enum(["entry", "mid", "senior", "lead", "principal"])
    .nullable()
    .optional()
    .default(null),
  sourceType: z.enum(["text", "url"]).optional().default("text"),
  sourceUrl: nullableString,
  rawText: nullableString,
  status: z
    .enum(["draft", "processing", "ready", "parsed", "failed", "archived"])
    .optional()
    .default("draft"),
  description: nullableString,
  responsibilities: z.array(z.string()).optional().default([]),
  requirements: z.array(z.string()).optional().default([]),
  benefits: z.array(z.string()).optional().default([]),
  archivedAt: z.string().nullable().optional().default(null),
  createdAt: z.string().optional().default(""),
  updatedAt: z.string().optional().default(""),
});

export const jobListSchema = z.array(jobSchema);

export const jobRequirementSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: z.string().nullable().optional(),
});

export const jobSkillSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  required: z.boolean().optional(),
});
