import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/shared/motion";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/layout/container";
import { Section } from "@/shared/layout/section";
import { cta } from "../data/landing-content";

export function CtaSection() {
  return (
    <Section>
      <Container size="sm">
        <FadeIn>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/[0.06] via-background to-accent/[0.06] p-8 text-center sm:p-14">
            {/* Glow accents */}
            <div
              className="pointer-events-none absolute inset-0 -z-10"
              aria-hidden="true"
            >
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-[80px]" />
              <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-accent/10 blur-[80px]" />
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              {cta.headline}
            </h2>
            <p className="mt-4 max-w-lg mx-auto text-muted">
              {cta.subheadline}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="animate-glow" asChild>
                <Link href="/register">
                  {cta.primary}{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#how-it-works">{cta.secondary}</Link>
              </Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
