import type { Step } from "../data/landing-content";
import { FileUp, Link2, BarChart3 } from "lucide-react";

const stepIcons = [FileUp, Link2, BarChart3];

export function StepCard({ step, index }: { step: Step; index: number }) {
  const Icon = stepIcons[index] ?? BarChart3;

  return (
    <div className="group relative flex gap-6">
      {/* Timeline connector */}
      <div className="hidden flex-col items-center md:flex">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary/30 bg-primary/10 text-lg font-bold text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          {step.step}
        </div>
        {index < 2 && (
          <div className="w-px flex-1 bg-gradient-to-b from-primary/30 to-border" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-12">
        <div className="rounded-xl border border-border bg-surface p-6 transition-all duration-200 hover:border-border-hover hover:shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              {/* Mobile step number */}
              <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-primary md:hidden">
                Step {step.step}
              </span>
              <h3 className="text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </div>
          </div>

          {/* Mini visual */}
          <div className="mt-4 flex items-center gap-3 rounded-lg bg-elevated/60 px-4 py-3">
            <Icon
              className="h-4 w-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-medium text-foreground">
                {step.visual.label}
              </p>
              <p className="text-xs text-muted">{step.visual.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
