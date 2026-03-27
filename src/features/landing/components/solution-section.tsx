import { FadeIn } from "@/shared/motion";
import { Container } from "@/shared/layout/container";
import { Section } from "@/shared/layout/section";
import { solution } from "../data/landing-content";

export function SolutionSection() {
  return (
    <Section className="bg-surface/50">
      <Container>
        <FadeIn>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {solution.headline}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              {solution.subheadline}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {solution.columns.map((col, i) => (
            <FadeIn key={col.title} delay={i * 0.1}>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light">
                  <col.icon
                    className="h-6 w-6 text-primary"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {col.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {col.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
