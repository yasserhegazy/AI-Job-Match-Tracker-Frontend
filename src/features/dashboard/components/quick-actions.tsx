import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Skeleton } from "@/shared/feedback/skeleton";
import type { DashboardAction } from "../types";

interface QuickActionsProps {
  actions: DashboardAction[];
  loading?: boolean;
  error?: string | null;
}

function QuickActionsSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-5 w-28" />
      </CardHeader>
      <CardContent className="space-y-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-12 w-full" />
        ))}
      </CardContent>
    </Card>
  );
}

const FALLBACK_ACTIONS: DashboardAction[] = [
  {
    id: "upload-resume",
    label: "Upload a resume",
    href: "/dashboard/resumes",
    description: "Add your latest resume for AI parsing.",
  },
  {
    id: "edit-profile",
    label: "Complete profile",
    href: "/dashboard/profile",
    description: "Improve matching by finishing profile details.",
  },
  {
    id: "resume-versions",
    label: "Review resume versions",
    href: "/dashboard/resume-versions",
    description: "Open generated resumes and compare changes.",
  },
];

export function QuickActions({ actions, loading, error }: QuickActionsProps) {
  if (loading) return <QuickActionsSkeleton />;

  const actionItems = actions.length > 0 ? actions : FALLBACK_ACTIONS;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Quick actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {error && (
          <p className="text-xs text-muted">
            Live suggestions unavailable. Showing default actions.
          </p>
        )}
        {actionItems.map((action) => (
          <Link
            key={action.id}
            href={action.href}
            className="group flex items-center justify-between rounded-md border border-border p-3 transition-colors hover:border-primary/40"
          >
            <div>
              <p className="text-sm font-medium text-foreground">{action.label}</p>
              {action.description && (
                <p className="text-xs text-muted mt-0.5">{action.description}</p>
              )}
            </div>
            <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
