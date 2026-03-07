import type { Feature } from "../data/landing-content";

export function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div className="group rounded-xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-border-hover hover:shadow-md">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-primary-light to-accent-light transition-colors group-hover:from-primary/20 group-hover:to-accent/15">
        <feature.icon className="h-5 w-5 text-primary" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-foreground">
        {feature.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {feature.description}
      </p>
    </div>
  );
}
