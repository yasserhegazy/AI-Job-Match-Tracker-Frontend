import Link from "next/link";
import { ArrowRight, Target, FileText, BarChart3, Zap, Shield, Sparkles } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Card, CardContent } from "@/shared/ui/card";
import { Container } from "@/shared/layout/container";
import { Section } from "@/shared/layout/section";

const features = [
  {
    icon: Target,
    title: "AI Match Analysis",
    description:
      "Get a hybrid match score combining rule-based logic and AI-powered semantic evaluation. Understand exactly how you fit any role.",
  },
  {
    icon: FileText,
    title: "Tailored ATS Resumes",
    description:
      "Generate job-specific, ATS-optimized resume versions from your base CV. Keep your original, customize for every application.",
  },
  {
    icon: BarChart3,
    title: "Gap Analysis & Insights",
    description:
      "See your strengths and skill gaps at a glance. Get actionable recommendations to improve your match score.",
  },
  {
    icon: Zap,
    title: "Smart Cover Letters",
    description:
      "Auto-generate role-specific cover letters using your profile and the job description. Edit, save, and export.",
  },
];

const steps = [
  {
    step: "01",
    title: "Upload Your Resume",
    description: "Upload your base CV once. We parse and structure it automatically so you never re-enter data.",
  },
  {
    step: "02",
    title: "Add a Job",
    description: "Paste a job description or submit a URL. We extract requirements, skills, and keywords instantly.",
  },
  {
    step: "03",
    title: "Get Your Match Score",
    description: "Our hybrid AI engine scores your fit, highlights strengths, identifies gaps, and generates tailored documents.",
  },
];

export default function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <Section spacing="lg" className="relative overflow-hidden">
        {/* Background gradient accent */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl" />
        </div>

        <Container>
          <div className="flex flex-col items-center text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              AI-powered career intelligence for tech professionals
            </div>

            {/* Headline */}
            <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Land your next tech role with{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                AI-powered precision
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
              Analyze job descriptions, get explainable match scores, generate tailored ATS-friendly
              resumes, and track every application — all in one place.
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="animate-glow" asChild>
                <Link href="/register">
                  Start Free <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#how-it-works">See How It Works</Link>
              </Button>
            </div>

            {/* Trust signals */}
            <div className="mt-12 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Shield className="h-4 w-4" />
                <span>Your data stays private</span>
              </div>
              <div className="hidden h-4 w-px bg-border sm:block" />
              <div className="hidden items-center gap-1.5 sm:flex">
                <Zap className="h-4 w-4" />
                <span>Results in seconds</span>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Features Section */}
      <Section id="features" className="bg-surface/50">
        <Container>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything you need to compete
            </h2>
            <p className="mt-4 text-lg text-muted">
              From analysis to application — a complete toolkit for modern tech job seekers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="group cursor-default transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:hover:border-primary/30"
              >
                <CardContent className="flex flex-col gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light transition-colors group-hover:bg-primary/20">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* How It Works Section */}
      <Section id="how-it-works">
        <Container size="md">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Three steps to a stronger application
            </h2>
            <p className="mt-4 text-lg text-muted">
              Simple workflow, powerful results. Go from raw resume to tailored application in minutes.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {steps.map((step) => (
              <div
                key={step.step}
                className="group flex items-start gap-6 rounded-xl border border-border bg-surface p-6 transition-all duration-200 hover:border-primary/30 hover:shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {step.step}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className="bg-surface/50">
        <Container size="sm">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/5 via-background to-accent/5 p-8 text-center sm:p-12">
            <div className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-accent/10 blur-3xl" />
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Ready to stand out?
            </h2>
            <p className="mt-4 text-muted">
              Join tech professionals who use AI to land better roles faster.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/register">
                  Get Started — It&apos;s Free <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
