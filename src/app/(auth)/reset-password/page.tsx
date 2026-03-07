import type { Metadata } from "next";
import { Suspense } from "react";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";
import { LoadingSpinner } from "@/shared/ui/loading-spinner";

export const metadata: Metadata = {
  title: "Reset Password — JobMatchAI",
  description: "Set a new password for your JobMatchAI account.",
};

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[200px] items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}
