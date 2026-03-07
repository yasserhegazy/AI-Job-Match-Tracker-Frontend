import { Avatar } from "@/shared/ui/avatar";
import { CompletionRing } from "./completion-ring";

interface WelcomeHeroProps {
  fullName: string;
  headline: string;
  completionPct: number;
}

export function WelcomeHero({
  fullName,
  headline,
  completionPct,
}: WelcomeHeroProps) {
  const firstName = fullName ? fullName.split(" ")[0] : "";

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-primary/5 via-background to-accent/5 p-6 sm:p-8">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-accent/5 blur-2xl" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar
            name={fullName}
            size="lg"
            className="ring-2 ring-primary/20 ring-offset-2 ring-offset-background"
          />
          <div>
            <h1 className="text-2xl font-bold">
              Welcome back{firstName ? `, ${firstName}` : ""}
            </h1>
            <p className="text-sm text-muted mt-0.5">
              {headline || "Let\u2019s build your career profile."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:flex-col sm:items-end">
          <CompletionRing percentage={completionPct} />
          <p className="text-xs text-muted hidden sm:block">Profile complete</p>
        </div>
      </div>
    </div>
  );
}
