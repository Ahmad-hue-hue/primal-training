import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Title from "@/components/title";

describe("Title", () => {
  it("renders the hero headline with the accent second line", () => {
    render(<Title title="Train Hard. " titleTwo="live Better" />);

    expect(screen.getByText("Train Hard.")).toBeInTheDocument();
    expect(screen.getByText("live Better")).toBeInTheDocument();
  });
});
