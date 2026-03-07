import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Progress } from "@/shared/ui/progress";
import { Badge } from "@/shared/ui/badge";
import { User, ArrowRight, CheckCircle, Circle } from "lucide-react";
import type { ChecklistItem } from "../_hooks/use-dashboard-data";

interface ProfileCompletionCardProps {
  completionPct: number;
  checklist: ChecklistItem[];
}

export function ProfileCompletionCard({
  completionPct,
  checklist,
}: ProfileCompletionCardProps) {
  const isComplete = completionPct === 100;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Profile Completion</CardTitle>
          <Badge
            className={
              isComplete ? "bg-success/10 text-success border-success/20" : ""
            }
          >
            {isComplete ? "Complete" : `${completionPct}%`}
          </Badge>
        </div>
        <Progress
          value={completionPct}
          className="mt-2 h-2"
          indicatorClassName={
            isComplete
              ? "bg-gradient-to-r from-success to-success"
              : "bg-gradient-to-r from-primary to-accent"
          }
        />
      </CardHeader>
      <CardContent className="space-y-3">
        {checklist.map((item) => (
          <div key={item.label} className="flex items-center gap-3 text-sm">
            {item.done ? (
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-success/10">
                <CheckCircle className="h-3.5 w-3.5 text-success" />
              </div>
            ) : (
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-surface border border-border">
                <Circle className="h-3 w-3 text-muted" />
              </div>
            )}
            <span
              className={
                item.done ? "text-muted" : "text-foreground font-medium"
              }
            >
              {item.label}
            </span>
          </div>
        ))}
        <div className="pt-2">
          <Link href="/dashboard/profile">
            <Button variant="outline" size="sm" className="w-full group">
              <User className="h-4 w-4 mr-2" />
              {isComplete ? "View Profile" : "Complete Profile"}
              <ArrowRight className="h-4 w-4 ml-auto group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
