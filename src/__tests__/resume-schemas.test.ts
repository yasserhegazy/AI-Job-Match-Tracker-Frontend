import { describe, it, expect } from "vitest";
import { resumeUploadSchema } from "@/features/resumes/schemas";

describe("resumeUploadSchema", () => {
  it("accepts empty title", () => {
    const result = resumeUploadSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it("accepts a valid title", () => {
    const result = resumeUploadSchema.safeParse({ title: "My Resume" });
    expect(result.success).toBe(true);
  });

  it("rejects too long title", () => {
    const result = resumeUploadSchema.safeParse({ title: "x".repeat(256) });
    expect(result.success).toBe(false);
  });
});
