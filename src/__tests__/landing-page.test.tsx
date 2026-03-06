import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

// Test the landing page sections render.
// Since the landing page uses Next.js Link and icons, we test the raw components.
// We import the page as a React component.
import LandingPage from "@/app/(marketing)/page";

describe("Landing Page", () => {
  it("renders the hero headline", () => {
    render(<LandingPage />);
    expect(screen.getByText(/land your next tech role/i)).toBeInTheDocument();
  });

  it("renders CTA buttons", () => {
    render(<LandingPage />);
    expect(screen.getByText(/start free/i)).toBeInTheDocument();
    expect(screen.getByText(/see how it works/i)).toBeInTheDocument();
  });

  it("renders feature cards", () => {
    render(<LandingPage />);
    expect(screen.getByText("AI Match Analysis")).toBeInTheDocument();
    expect(screen.getByText("Tailored ATS Resumes")).toBeInTheDocument();
    expect(screen.getByText("Gap Analysis & Insights")).toBeInTheDocument();
    expect(screen.getByText("Smart Cover Letters")).toBeInTheDocument();
  });

  it("renders how-it-works steps", () => {
    render(<LandingPage />);
    expect(screen.getByText("Upload Your Resume")).toBeInTheDocument();
    expect(screen.getByText("Add a Job")).toBeInTheDocument();
    expect(screen.getByText("Get Your Match Score")).toBeInTheDocument();
  });

  it("renders final CTA section", () => {
    render(<LandingPage />);
    expect(screen.getByText(/ready to stand out/i)).toBeInTheDocument();
  });
});
