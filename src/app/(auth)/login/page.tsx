import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Sign In — JobMatchAI",
  description: "Sign in to your JobMatchAI account.",
};

export default function LoginPage() {
  return <LoginForm />;
}
