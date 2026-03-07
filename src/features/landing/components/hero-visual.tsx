import { CheckCircle2, XCircle } from "lucide-react";
import { Badge } from "@/shared/ui/badge";

const skills = [
  { name: "React", match: true },
  { name: "TypeScript", match: true },
  { name: "Next.js", match: true },
  { name: "GraphQL", match: false },
  { name: "Node.js", match: true },
  { name: "AWS", match: false },
];

export function HeroVisual() {
  return (
    <div className="relative">
      {/* Glow behind */}
      <div
        className="absolute inset-0 -z-10 rounded-3xl bg-primary/[0.08] blur-[60px]"
        aria-hidden="true"
      />

      {/* Main card */}
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-lg">
        {/* Job header */}
        <div className="mb-5 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              Match Result
            </p>
            <h3 className="mt-1 text-lg font-semibold text-foreground">
              Senior Frontend Engineer
            </h3>
            <p className="text-sm text-muted">Stripe · Remote</p>
          </div>
          {/* Score ring */}
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            <svg
              className="h-16 w-16 -rotate-90"
              viewBox="0 0 64 64"
              aria-hidden="true"
            >
              <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                className="text-elevated"
              />
              <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeDasharray={`${0.87 * 2 * Math.PI * 28} ${2 * Math.PI * 28}`}
                strokeLinecap="round"
                className="text-primary"
              />
            </svg>
            <span className="absolute text-lg font-bold text-foreground font-mono">
              87%
            </span>
          </div>
        </div>

        {/* Skill tags */}
        <div className="mb-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">
            Skill Match
          </p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill.name}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                  skill.match
                    ? "bg-success-light text-success"
                    : "bg-danger-light text-danger"
                }`}
              >
                {skill.match ? (
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <XCircle className="h-3 w-3" aria-hidden="true" />
                )}
                {skill.name}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 border-t border-border pt-4">
          <div className="h-9 flex-1 rounded-md bg-primary px-3 text-center text-sm font-medium leading-9 text-primary-foreground">
            Generate Resume
          </div>
          <div className="h-9 rounded-md border border-border px-3 text-center text-sm font-medium leading-9 text-foreground">
            View Gaps
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -bottom-3 -left-3 rounded-lg border border-border bg-surface px-3 py-2 shadow-md">
        <div className="flex items-center gap-2">
          <Badge variant="success" className="text-[11px]">
            3 docs generated
          </Badge>
        </div>
      </div>
    </div>
  );
}
