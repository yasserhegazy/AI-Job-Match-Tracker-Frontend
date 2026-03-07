import Link from "next/link";
import { CheckCircle2, XCircle } from "lucide-react";
import { FadeIn } from "@/shared/motion";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/layout/container";
import { Section } from "@/shared/layout/section";
import { ArrowRight } from "lucide-react";

const previewSkills = [
  { name: "React", match: true },
  { name: "TypeScript", match: true },
  { name: "System Design", match: true },
  { name: "GraphQL", match: false },
  { name: "Node.js", match: true },
  { name: "Kubernetes", match: false },
  { name: "CI/CD", match: true },
  { name: "AWS", match: false },
];

const strengths = [
  "5+ years React & TypeScript",
  "Strong frontend architecture",
  "CI/CD pipeline experience",
];

export function ProductPreview() {
  return (
    <Section>
      <Container>
        <FadeIn>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              See exactly where you stand
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              Every match comes with a detailed breakdown — no black boxes, no
              guessing.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="relative mx-auto max-w-4xl">
            {/* Glow */}
            <div
              className="absolute inset-0 -z-10 rounded-3xl bg-primary/[0.06] blur-[80px]"
              aria-hidden="true"
            />

            {/* Main preview card */}
            <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-lg">
              {/* Header bar */}
              <div className="flex items-center justify-between border-b border-border bg-elevated/50 px-6 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-danger/60" />
                    <div className="h-3 w-3 rounded-full bg-warning/60" />
                    <div className="h-3 w-3 rounded-full bg-success/60" />
                  </div>
                  <span className="text-xs text-muted font-mono">
                    match-analysis
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto_1fr]">
                {/* Left: job + score */}
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">
                    Job Match
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-foreground">
                    Staff Frontend Engineer
                  </h3>
                  <p className="text-sm text-muted">
                    Vercel · San Francisco (Remote OK)
                  </p>

                  {/* Score */}
                  <div className="mt-6 flex items-center gap-4">
                    <div className="relative flex h-20 w-20 items-center justify-center">
                      <svg
                        className="-rotate-90 h-20 w-20"
                        viewBox="0 0 80 80"
                        aria-hidden="true"
                      >
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="5"
                          className="text-elevated"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="5"
                          strokeDasharray={`${0.87 * 2 * Math.PI * 34} ${2 * Math.PI * 34}`}
                          strokeLinecap="round"
                          className="text-primary"
                        />
                      </svg>
                      <span className="absolute text-2xl font-bold text-foreground font-mono">
                        87%
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Strong Match
                      </p>
                      <p className="text-xs text-muted">3 gaps identified</p>
                    </div>
                  </div>

                  {/* Strengths */}
                  <div className="mt-5">
                    <p className="mb-2 text-xs font-medium uppercase tracking-wider text-success">
                      Top Strengths
                    </p>
                    <ul className="flex flex-col gap-1.5">
                      {strengths.map((s) => (
                        <li
                          key={s}
                          className="flex items-center gap-2 text-sm text-muted"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-success shrink-0"
                            aria-hidden="true"
                          />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Divider */}
                <div className="hidden w-px bg-border md:block" />

                {/* Right: skills */}
                <div>
                  <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">
                    Skills Breakdown
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {previewSkills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                          skill.match
                            ? "bg-success-light text-success"
                            : "bg-danger-light text-danger"
                        }`}
                      >
                        {skill.match ? (
                          <CheckCircle2
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle className="h-3 w-3" aria-hidden="true" />
                        )}
                        {skill.name}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="mt-6 flex flex-col gap-2">
                    <div className="h-9 rounded-md bg-primary text-center text-sm font-medium leading-9 text-primary-foreground">
                      Generate Tailored Resume
                    </div>
                    <div className="h-9 rounded-md border border-border text-center text-sm font-medium leading-9 text-foreground">
                      Generate Cover Letter
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.25}>
          <div className="mt-10 text-center">
            <Button size="lg" asChild>
              <Link href="/register">
                Start your first match — it&apos;s free{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
