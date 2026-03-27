import { FadeIn } from "@/shared/motion";
import { Container } from "@/shared/layout/container";
import { Section } from "@/shared/layout/section";
import { pain } from "../data/landing-content";

export function PainSection() {
  return (
    <Section>
      <Container>
        <FadeIn>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {pain.headline}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              {pain.subheadline}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {pain.cards.map((card, i) => (
            <FadeIn key={card.title} delay={i * 0.1}>
              <div className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-hover">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-danger-light">
                  <card.icon
                    className="h-5 w-5 text-danger"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {card.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
