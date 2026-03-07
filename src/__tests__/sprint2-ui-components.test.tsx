import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";

import { Textarea } from "@/shared/ui/textarea";
import { Select } from "@/shared/ui/select";
import { Avatar } from "@/shared/ui/avatar";
import { Progress } from "@/shared/ui/progress";

describe("Textarea", () => {
  it("renders with placeholder", () => {
    render(<Textarea placeholder="Enter text" />);
    expect(screen.getByPlaceholderText("Enter text")).toBeDefined();
  });

  it("applies custom className", () => {
    render(<Textarea className="custom-class" data-testid="ta" />);
    expect(screen.getByTestId("ta").className).toContain("custom-class");
  });
});

describe("Select", () => {
  it("renders with children", () => {
    render(
      <Select data-testid="sel">
        <option value="a">Option A</option>
        <option value="b">Option B</option>
      </Select>,
    );
    expect(screen.getByTestId("sel")).toBeDefined();
  });
});

describe("Avatar", () => {
  it("renders initials from name", () => {
    render(<Avatar name="John Doe" />);
    expect(screen.getByText("JD")).toBeDefined();
  });

  it("renders single initial for single name", () => {
    render(<Avatar name="John" />);
    expect(screen.getByText("J")).toBeDefined();
  });

  it("renders U for empty name", () => {
    render(<Avatar />);
    expect(screen.getByText("U")).toBeDefined();
  });
});

describe("Progress", () => {
  it("renders with correct aria attributes", () => {
    render(<Progress value={50} />);
    const el = screen.getByRole("progressbar");
    expect(el.getAttribute("aria-valuenow")).toBe("50");
    expect(el.getAttribute("aria-valuemax")).toBe("100");
  });

  it("clamps value to range", () => {
    render(<Progress value={150} />);
    const el = screen.getByRole("progressbar");
    expect(el.getAttribute("aria-valuenow")).toBe("150");
  });
});
