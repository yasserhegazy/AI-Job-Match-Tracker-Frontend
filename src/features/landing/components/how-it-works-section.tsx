import { FadeIn } from "@/shared/motion";
import { Container } from "@/shared/layout/container";
import { Section } from "@/shared/layout/section";
import { steps } from "../data/landing-content";
import { StepCard } from "./step-card";

export function HowItWorksSection() {
  return (
    <Section id="how-it-works" className="bg-surface/50">
      <Container size="md">
        <FadeIn>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Three steps to a stronger application
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted">
              Simple workflow, powerful results. Go from raw resume to tailored
              application in minutes.
            </p>
          </div>
        </FadeIn>

        <div className="flex flex-col">
          {steps.map((step, i) => (
            <FadeIn key={step.step} delay={i * 0.12}>
              <StepCard step={step} index={i} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
