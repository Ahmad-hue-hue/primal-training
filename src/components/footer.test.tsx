import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Footer from "@/components/footer";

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
  }) => <img alt={alt} {...props} />,
}));

describe("Footer", () => {
  it("shows contact details visitors can use to reach the gym", () => {
    render(<Footer />);

    expect(screen.getByText("CONTACT")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "hello@figma.com" })).toHaveAttribute(
      "href",
      "mailto:hello@figma.com",
    );
    expect(screen.getByRole("link", { name: "(203) 555-5555" })).toHaveAttribute(
      "href",
      "tel:+12035555555",
    );
  });

  it("lists opening hours for planning visits", () => {
    render(<Footer />);

    expect(screen.getByText("OPENING HOURS")).toBeInTheDocument();
    expect(screen.getByText("MON - FRI")).toBeInTheDocument();
    expect(screen.getByText("5:00 – 23:00")).toBeInTheDocument();
  });
});
