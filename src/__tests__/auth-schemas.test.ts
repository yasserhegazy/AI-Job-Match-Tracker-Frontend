import { describe, it, expect } from "vitest";
import {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@/features/auth/schemas/auth.schema";

describe("Login Schema Validation", () => {
  it("accepts valid login data", () => {
    const result = loginSchema.safeParse({
      email: "user@example.com",
      password: "password123",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = loginSchema.safeParse({
      email: "not-an-email",
      password: "password123",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty password", () => {
    const result = loginSchema.safeParse({
      email: "user@example.com",
      password: "",
    });
    expect(result.success).toBe(false);
  });
});

describe("Register Schema Validation", () => {
  it("accepts valid registration data", () => {
    const result = registerSchema.safeParse({
      fullName: "Jane Doe",
      email: "jane@example.com",
      password: "securepass123",
      confirmPassword: "securepass123",
    });
    expect(result.success).toBe(true);
  });

  it("rejects short name", () => {
    const result = registerSchema.safeParse({
      fullName: "J",
      email: "j@example.com",
      password: "securepass123",
      confirmPassword: "securepass123",
    });
    expect(result.success).toBe(false);
  });

  it("rejects password mismatch", () => {
    const result = registerSchema.safeParse({
      fullName: "Jane Doe",
      email: "jane@example.com",
      password: "securepass123",
      confirmPassword: "differentpass",
    });
    expect(result.success).toBe(false);
  });

  it("rejects short password", () => {
    const result = registerSchema.safeParse({
      fullName: "Jane Doe",
      email: "jane@example.com",
      password: "short",
      confirmPassword: "short",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid email", () => {
    const result = registerSchema.safeParse({
      fullName: "Jane Doe",
      email: "bad-email",
      password: "securepass123",
      confirmPassword: "securepass123",
    });
    expect(result.success).toBe(false);
  });
});

describe("Forgot Password Schema Validation", () => {
  it("accepts valid email", () => {
    const result = forgotPasswordSchema.safeParse({
      email: "user@example.com",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = forgotPasswordSchema.safeParse({
      email: "not-valid",
    });
    expect(result.success).toBe(false);
  });
});

describe("Reset Password Schema Validation", () => {
  it("accepts valid reset password data", () => {
    const result = resetPasswordSchema.safeParse({
      password: "newsecurepass123",
      confirmPassword: "newsecurepass123",
    });
    expect(result.success).toBe(true);
  });

  it("rejects short password", () => {
    const result = resetPasswordSchema.safeParse({
      password: "short",
      confirmPassword: "short",
    });
    expect(result.success).toBe(false);
  });

  it("rejects password mismatch", () => {
    const result = resetPasswordSchema.safeParse({
      password: "newsecurepass123",
      confirmPassword: "differentpass",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty confirm password", () => {
    const result = resetPasswordSchema.safeParse({
      password: "newsecurepass123",
      confirmPassword: "",
    });
    expect(result.success).toBe(false);
  });
});
