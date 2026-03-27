import { cn } from "@/core/utils/cn";

interface FormMessageProps {
  message?: string;
  children?: React.ReactNode;
  variant?: "error" | "success";
  className?: string;
}

export function FormMessage({ message, children, variant = "error", className }: FormMessageProps) {
  const content = message || children;
  if (!content) return null;

  return (
    <p
      className={cn(
        "text-sm transition-opacity duration-200",
        variant === "error" ? "text-danger" : "text-success",
        className,
      )}
      role="alert"
    >
      {content}
    </p>
  );
}
