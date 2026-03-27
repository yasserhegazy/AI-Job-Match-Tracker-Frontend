import { cn } from "@/core/utils/cn";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn("animate-skeleton rounded-md bg-elevated", className)}
      aria-hidden="true"
    />
  );
}
