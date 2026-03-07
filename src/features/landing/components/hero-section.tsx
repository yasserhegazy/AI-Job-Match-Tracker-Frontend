"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/layout/container";
import { Section } from "@/shared/layout/section";
import { hero } from "../data/landing-content";
import { HeroVisual } from "./hero-visual";
import { DotPattern } from "./dot-pattern";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export function HeroSection() {
  return (
    <Section spacing="lg" className="relative overflow-hidden">
      {/* Background effects */}
      <DotPattern className="pointer-events-none absolute inset-0 -z-20 text-foreground" />
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/3 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/[0.07] blur-[100px]" />
        <div className="absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-accent/[0.05] blur-[100px]" />
      </div>

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          {/* Text column */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Badge */}
            <motion.div {...fadeUp(0)}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted">
                <Sparkles
                  className="h-3.5 w-3.5 text-primary"
                  aria-hidden="true"
                />
                {hero.badge}
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...fadeUp(0.1)}
              className="max-w-2xl text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.08]"
            >
              {hero.headline.before}{" "}
              <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                {hero.headline.gradient}
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              {...fadeUp(0.2)}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
            >
              {hero.subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...fadeUp(0.3)}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Button size="lg" className="animate-glow" asChild>
                <Link href="/register">
                  {hero.cta.primary}{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#how-it-works">{hero.cta.secondary}</Link>
              </Button>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              {...fadeUp(0.4)}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted"
            >
              {hero.trust.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Visual column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
