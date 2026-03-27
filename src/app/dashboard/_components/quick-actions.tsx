import Link from "next/link";
import { Card, CardContent } from "@/shared/ui/card";
import { User, Upload, Rocket } from "lucide-react";
import type { ReactNode } from "react";

interface ActionItem {
  href: string;
  icon: ReactNode;
  title: string;
  subtitle: string;
}

const ACTIONS: ActionItem[] = [
  {
    href: "/dashboard/profile/setup",
    icon: <Rocket className="h-5 w-5 text-primary" />,
    title: "Quick Setup",
    subtitle: "3-step guided wizard",
  },
  {
    href: "/dashboard/profile",
    icon: <User className="h-5 w-5 text-accent" />,
    title: "Edit Profile",
    subtitle: "Skills, experience & more",
  },
  {
    href: "/dashboard/resumes",
    icon: <Upload className="h-5 w-5 text-success" />,
    title: "Upload Resume",
    subtitle: "PDF or DOCX, up to 10MB",
  },
];

const ICON_BG: Record<number, string> = {
  0: "bg-primary/10",
  1: "bg-accent/10",
  2: "bg-success/10",
};

export function QuickActions() {
  return (
    <div>
      <h2 className="text-sm font-semibold text-muted mb-3">Getting Started</h2>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
        {ACTIONS.map((action, i) => (
          <Link key={action.href} href={action.href}>
            <Card className="group cursor-pointer hover:border-primary/40 hover:shadow-md transition-all">
              <CardContent className="py-5 text-center">
                <div
                  className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl ${ICON_BG[i]} mb-3 group-hover:scale-110 transition-transform`}
                >
                  {action.icon}
                </div>
                <p className="text-sm font-semibold">{action.title}</p>
                <p className="text-xs text-muted mt-1">{action.subtitle}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
