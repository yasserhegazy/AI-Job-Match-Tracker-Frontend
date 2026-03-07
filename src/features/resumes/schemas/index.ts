import { z } from "zod/v4";

export const resumeUploadSchema = z.object({
  title: z.string().max(255).optional(),
});

export type ResumeUploadFormData = z.infer<typeof resumeUploadSchema>;
