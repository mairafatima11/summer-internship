import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "../Navbar";

// Wrapper component to provide BrowserRouter context
const NavbarWithRouter = () => (
  <BrowserRouter>
    <Navbar />
  </BrowserRouter>
);

describe("Navbar Component", () => {
  it("should render the navbar with all navigation links", () => {
    render(<NavbarWithRouter />);

    expect(
      screen.getByRole("navigation", { hidden: true }),
    ).toBeInTheDocument();
    expect(screen.getByText("Frontend Fundamentals")).toBeInTheDocument();
  });

  it("should have Home, About, and Contact links", () => {
    render(<NavbarWithRouter />);

    expect(screen.getByRole("link", { name: /home/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /about/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /contact/i })).toBeInTheDocument();
  });

  it("should have correct href attributes for navigation links", () => {
    render(<NavbarWithRouter />);

    const homeLink = screen.getByRole("link", { name: /home/i });
    const aboutLink = screen.getByRole("link", { name: /about/i });
    const contactLink = screen.getByRole("link", { name: /contact/i });
    const brandLink = screen.getByRole("link", {
      name: /frontend fundamentals/i,
    });

    expect(homeLink).toHaveAttribute("href", "/");
    expect(aboutLink).toHaveAttribute("href", "/about");
    expect(contactLink).toHaveAttribute("href", "/contact");
    expect(brandLink).toHaveAttribute("href", "/");
  });

  it("should render navbar with correct semantic structure", () => {
    render(<NavbarWithRouter />);

    const header = screen.getByRole("banner");
    expect(header).toBeInTheDocument();

    const nav = screen.getByRole("navigation", { hidden: true });
    expect(nav).toHaveAttribute("aria-label", "Main navigation");
  });

  it("should render navigation list with correct number of items", () => {
    const { container } = render(<NavbarWithRouter />);

    const navItems = container.querySelectorAll(".navbar__links li");
    expect(navItems).toHaveLength(3);
  });

  it("should have proper styling classes on navbar elements", () => {
    const { container } = render(<NavbarWithRouter />);

    expect(container.querySelector(".navbar")).toBeInTheDocument();
    expect(container.querySelector(".navbar__inner")).toBeInTheDocument();
    expect(container.querySelector(".navbar__brand")).toBeInTheDocument();
    expect(container.querySelector(".navbar__links")).toBeInTheDocument();
  });

  it("should render all navigation items with proper classes", () => {
    const { container } = render(<NavbarWithRouter />);

    const navLinks = container.querySelectorAll(".navbar__link");
    expect(navLinks.length).toBeGreaterThanOrEqual(3);

    navLinks.forEach((link) => {
      expect(link).toHaveClass("navbar__link");
    });
  });
});
