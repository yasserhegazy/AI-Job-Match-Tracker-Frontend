import { describe, it, expect } from "vitest";
import {
  profileBasicsSchema,
  experienceSchema,
  educationSchema,
  projectSchema,
} from "@/features/profile/schemas";

describe("profileBasicsSchema", () => {
  it("accepts valid data", () => {
    const result = profileBasicsSchema.safeParse({
      fullName: "John Doe",
      headline: "Senior Engineer",
      summary: "Experienced dev",
      locationText: "NYC",
    });
    expect(result.success).toBe(true);
  });

  it("requires fullName", () => {
    const result = profileBasicsSchema.safeParse({ fullName: "" });
    expect(result.success).toBe(false);
  });

  it("validates linkedin URL", () => {
    const result = profileBasicsSchema.safeParse({
      fullName: "John",
      linkedinUrl: "not-a-url",
    });
    expect(result.success).toBe(false);
  });

  it("allows empty optional URL", () => {
    const result = profileBasicsSchema.safeParse({
      fullName: "John",
      linkedinUrl: "",
      githubUrl: "",
    });
    expect(result.success).toBe(true);
  });
});

describe("experienceSchema", () => {
  it("accepts valid data", () => {
    const result = experienceSchema.safeParse({
      companyName: "Acme",
      title: "Developer",
    });
    expect(result.success).toBe(true);
  });

  it("requires company name", () => {
    const result = experienceSchema.safeParse({
      companyName: "",
      title: "Dev",
    });
    expect(result.success).toBe(false);
  });

  it("requires title", () => {
    const result = experienceSchema.safeParse({
      companyName: "Acme",
      title: "",
    });
    expect(result.success).toBe(false);
  });
});

describe("educationSchema", () => {
  it("accepts valid data", () => {
    const result = educationSchema.safeParse({
      institutionName: "MIT",
      degreeName: "BSc",
    });
    expect(result.success).toBe(true);
  });

  it("requires institution name", () => {
    const result = educationSchema.safeParse({
      institutionName: "",
    });
    expect(result.success).toBe(false);
  });
});

describe("projectSchema", () => {
  it("accepts valid data", () => {
    const result = projectSchema.safeParse({
      name: "My Project",
      description: "A cool project",
    });
    expect(result.success).toBe(true);
  });

  it("requires project name", () => {
    const result = projectSchema.safeParse({ name: "" });
    expect(result.success).toBe(false);
  });

  it("validates repo URL", () => {
    const result = projectSchema.safeParse({
      name: "Proj",
      repoUrl: "not-a-url",
    });
    expect(result.success).toBe(false);
  });

  it("allows empty repo URL", () => {
    const result = projectSchema.safeParse({
      name: "Proj",
      repoUrl: "",
    });
    expect(result.success).toBe(true);
  });
});
