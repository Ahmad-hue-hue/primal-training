import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Header from "@/components/header";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

vi.mock("next/image", () => ({
  default: ({
    alt,
    ...props
  }: {
    alt: string;
    src: string;
    width?: number;
    height?: number;
    className?: string;
    priority?: boolean;
  }) => <img alt={alt} {...props} />,
}));

vi.mock("@/components/mobile-nav", () => ({
  default: () => <div data-testid="mobile-nav" />,
}));

describe("Header", () => {
  it("exposes primary navigation routes for the site", () => {
    render(<Header />);

    expect(screen.getByRole("link", { name: "HOME" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "ABOUT" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(screen.getAllByRole("link", { name: "RESERVE YOUR SPOT" })[0]).toHaveAttribute(
      "href",
      "/reserve",
    );
  });
});
