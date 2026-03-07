import { FadeIn } from "@/shared/motion";
import { Container } from "@/shared/layout/container";
import { Section } from "@/shared/layout/section";
import { stats } from "../data/landing-content";

export function StatsSection() {
  return (
    <Section spacing="sm" className="bg-surface/50">
      <Container>
        <FadeIn>
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold tracking-tight text-foreground font-mono sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
