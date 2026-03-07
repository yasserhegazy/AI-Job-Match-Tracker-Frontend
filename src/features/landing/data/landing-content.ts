import {
  Target,
  FileText,
  BarChart3,
  Zap,
  Kanban,
  User,
  Shield,
  CheckCircle2,
  Send,
  CircleAlert,
  FileX,
  type LucideIcon,
} from "lucide-react";

/* ── Hero ─────────────────────────────────────── */

export const hero = {
  badge: "AI-powered career intelligence for tech professionals",
  headline: {
    before: "Land your next tech role with",
    gradient: "AI-powered precision",
  },
  subheadline:
    "Analyze job descriptions, get explainable match scores, generate tailored ATS-friendly resumes, and track every application — all in one place.",
  cta: {
    primary: "Start Free",
    secondary: "See How It Works",
  },
  trust: [
    { icon: Shield, label: "Your data stays private" },
    { icon: Zap, label: "Results in seconds" },
    { icon: CheckCircle2, label: "No credit card required" },
  ],
};

/* ── Pain Points ──────────────────────────────── */

export const pain = {
  headline: "Applying to tech jobs shouldn't feel like guesswork",
  subheadline:
    "Most candidates send the same resume everywhere and hope for the best. That approach hasn't worked since 2020.",
  cards: [
    {
      icon: Send,
      title: "Same resume everywhere",
      description:
        "You copy-paste the same CV into every application, ignoring each role's unique requirements.",
    },
    {
      icon: CircleAlert,
      title: "No idea if you're qualified",
      description:
        "You read a job description, feel uncertain, apply anyway, and never hear back.",
    },
    {
      icon: FileX,
      title: "Generic cover letters",
      description:
        "Hours spent writing letters that don't match the role, with no feedback on what's missing.",
    },
  ],
};

/* ── Solution / Value ─────────────────────────── */

export const solution = {
  headline: "JobMatchAI turns every application into a precision strike",
  subheadline:
    "Upload once, match instantly, tailor everything — powered by a hybrid AI engine that explains every decision.",
  columns: [
    {
      icon: Target,
      title: "Know your fit instantly",
      description:
        "Get a match score combining deterministic rules with AI-driven semantic analysis. No guessing.",
    },
    {
      icon: FileText,
      title: "Tailor every document",
      description:
        "Generate ATS-optimized resumes and cover letters specific to each role — from your base CV.",
    },
    {
      icon: Kanban,
      title: "Track everything in one place",
      description:
        "Manage your job pipeline, save tailored documents, and monitor application status.",
    },
  ],
};

/* ── Features ─────────────────────────────────── */

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: Target,
    title: "AI Match Scoring",
    description:
      "Hybrid engine combining rule-based analysis with AI semantic evaluation. Get an explainable score for every role.",
  },
  {
    icon: FileText,
    title: "ATS Resume Generation",
    description:
      "Generate job-specific, ATS-friendly resume versions from your base CV. Export and apply with confidence.",
  },
  {
    icon: BarChart3,
    title: "Gap Analysis",
    description:
      "See your strengths and skill gaps at a glance. Get actionable recommendations to improve your match.",
  },
  {
    icon: Zap,
    title: "Cover Letter Generation",
    description:
      "Auto-generate role-specific cover letters using your profile and the JD. Edit, save, and export.",
  },
  {
    icon: Kanban,
    title: "Job Tracking Pipeline",
    description:
      "Organize applications by status. Track saved, applied, interviewing, and offered roles in one view.",
  },
  {
    icon: User,
    title: "Profile Intelligence",
    description:
      "Parse your CV, connect GitHub, enrich your profile. Your skills are always structured and up-to-date.",
  },
];

/* ── How It Works ─────────────────────────────── */

export interface Step {
  step: string;
  title: string;
  description: string;
  visual: {
    label: string;
    detail: string;
  };
}

export const steps: Step[] = [
  {
    step: "01",
    title: "Upload Your Resume",
    description:
      "Upload your base CV once. We parse and structure it automatically so you never re-enter data.",
    visual: { label: "CV uploaded", detail: "47 skills extracted" },
  },
  {
    step: "02",
    title: "Add a Job",
    description:
      "Paste a job description or submit a URL. We extract requirements, skills, and keywords instantly.",
    visual: { label: "Senior Frontend Engineer", detail: "Stripe · Remote" },
  },
  {
    step: "03",
    title: "Get Your Match Score",
    description:
      "Our hybrid AI engine scores your fit, highlights strengths, identifies gaps, and generates tailored documents.",
    visual: { label: "Match score", detail: "87%" },
  },
];

/* ── Stats ─────────────────────────────────────── */

export const stats = [
  { value: "50+", label: "Tech skills analyzed per resume" },
  { value: "3", label: "Documents generated per job" },
  { value: "<30s", label: "To get your match score" },
  { value: "ATS", label: "Optimized output every time" },
];

/* ── Final CTA ─────────────────────────────────── */

export const cta = {
  headline: "Your next role is one upload away",
  subheadline:
    "Join tech professionals who use AI to land better roles faster. Free to start, no credit card required.",
  primary: "Get Started Free",
  secondary: "See how it works",
};
