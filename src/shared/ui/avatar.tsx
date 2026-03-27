import * as React from "react";
import { cn } from "@/core/utils/cn";

interface AvatarProps {
  name?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function Avatar({ name = "", className, size = "md" }: AvatarProps) {
  const initials = getInitials(name || "U");

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-primary/10 font-medium text-primary",
        sizeClasses[size],
        className,
      )}
    >
      {initials}
    </div>
  );
}

export { Avatar, type AvatarProps };
