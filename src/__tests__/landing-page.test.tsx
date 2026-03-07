import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import LandingPage from "@/app/(marketing)/page";

describe("Landing Page", () => {
  it("renders the hero headline", () => {
    render(<LandingPage />);
    expect(screen.getByText(/land your next tech role/i)).toBeInTheDocument();
  });

  it("renders CTA buttons", () => {
    render(<LandingPage />);
    const startLinks = screen.getAllByText(/start free/i);
    expect(startLinks.length).toBeGreaterThan(0);
    const howItWorksLinks = screen.getAllByText(/see how it works/i);
    expect(howItWorksLinks.length).toBeGreaterThan(0);
  });

  it("renders feature cards", () => {
    render(<LandingPage />);
    expect(screen.getByText("AI Match Scoring")).toBeInTheDocument();
    expect(screen.getByText("ATS Resume Generation")).toBeInTheDocument();
    expect(screen.getByText("Gap Analysis")).toBeInTheDocument();
    expect(screen.getByText("Cover Letter Generation")).toBeInTheDocument();
    expect(screen.getByText("Job Tracking Pipeline")).toBeInTheDocument();
    expect(screen.getByText("Profile Intelligence")).toBeInTheDocument();
  });

  it("renders how-it-works steps", () => {
    render(<LandingPage />);
    expect(screen.getByText("Upload Your Resume")).toBeInTheDocument();
    expect(screen.getByText("Add a Job")).toBeInTheDocument();
    expect(screen.getByText("Get Your Match Score")).toBeInTheDocument();
  });

  it("renders pain section", () => {
    render(<LandingPage />);
    expect(
      screen.getByText(/shouldn't feel like guesswork/i),
    ).toBeInTheDocument();
  });

  it("renders solution section", () => {
    render(<LandingPage />);
    expect(screen.getByText(/precision strike/i)).toBeInTheDocument();
  });

  it("renders stats section", () => {
    render(<LandingPage />);
    expect(screen.getByText("50+")).toBeInTheDocument();
  });

  it("renders final CTA section", () => {
    render(<LandingPage />);
    expect(
      screen.getByText(/your next role is one upload away/i),
    ).toBeInTheDocument();
  });
});
