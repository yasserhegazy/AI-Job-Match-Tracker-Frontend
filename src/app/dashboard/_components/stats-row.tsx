import Link from "next/link";
import { Card, CardContent } from "@/shared/ui/card";
import { User, FileText, Target, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import type { NextStepInfo } from "../_hooks/use-dashboard-data";

interface StatCardProps {
  icon: ReactNode;
  value: string;
  label: string;
}

function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <Card className="group hover:border-primary/30 transition-colors">
      <CardContent className="flex items-center gap-4 py-4">
        {icon}
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs text-muted">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

interface StatsRowProps {
  completedSteps: number;
  resumeCount: number;
  nextStep: NextStepInfo;
}

export function StatsRow({
  completedSteps,
  resumeCount,
  nextStep,
}: StatsRowProps) {
  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
      <StatCard
        icon={
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <User className="h-5 w-5 text-primary" />
          </div>
        }
        value={`${completedSteps}/5`}
        label="Profile sections"
      />

      <StatCard
        icon={
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
            <FileText className="h-5 w-5 text-accent" />
          </div>
        }
        value={String(resumeCount)}
        label={resumeCount === 1 ? "Resume uploaded" : "Resumes uploaded"}
      />

      <Link href={nextStep.href}>
        <Card className="group hover:border-primary/30 transition-colors cursor-pointer h-full">
          <CardContent className="flex items-center gap-4 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-warning/10">
              <Target className="h-5 w-5 text-warning" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Next step</p>
              <p className="text-xs text-muted truncate">{nextStep.label}</p>
            </div>
            <ArrowRight className="h-4 w-4 text-muted shrink-0 group-hover:text-primary transition-colors" />
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}
