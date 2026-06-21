import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "../Footer";

describe("Footer Component", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-06-21"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should render the footer element", () => {
    render(<Footer />);

    const footer = screen.getByRole("contentinfo");
    expect(footer).toBeInTheDocument();
  });

  it("should display correct copyright year", () => {
    render(<Footer />);

    expect(screen.getByText(/© 2024/)).toBeInTheDocument();
  });

  it("should display footer text with project name", () => {
    render(<Footer />);

    expect(screen.getByText(/Frontend Fundamentals/)).toBeInTheDocument();
  });

  it("should display footer text mentioning React and Vite", () => {
    render(<Footer />);

    expect(screen.getByText(/React \+ Vite/)).toBeInTheDocument();
  });

  it("should have footer styling class", () => {
    const { container } = render(<Footer />);

    expect(container.querySelector(".footer")).toBeInTheDocument();
  });

  it("should render footer paragraph with correct text structure", () => {
    render(<Footer />);

    const paragraph = screen.getByText(/© 2024 Frontend Fundamentals/);
    expect(paragraph).toBeInTheDocument();
    expect(paragraph.tagName).toBe("P");
  });

  it("should update year dynamically based on current date", () => {
    render(<Footer />);

    expect(screen.getByText(/© 2024/)).toBeInTheDocument();

    vi.setSystemTime(new Date("2025-06-21"));

    render(<Footer />);

    expect(screen.getByText(/© 2025/)).toBeInTheDocument();
  });
});