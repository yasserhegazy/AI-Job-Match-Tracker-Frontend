import { FadeIn } from "@/shared/motion";
import { Container } from "@/shared/layout/container";
import { Section } from "@/shared/layout/section";
import { features } from "../data/landing-content";
import { FeatureCard } from "./feature-card";

export function FeaturesSection() {
  return (
    <Section id="features">
      <Container>
        <FadeIn>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything you need to compete
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              From analysis to application — a complete AI-powered toolkit for
              modern tech job seekers.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <FadeIn key={feature.title} delay={i * 0.08}>
              <FeatureCard feature={feature} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
