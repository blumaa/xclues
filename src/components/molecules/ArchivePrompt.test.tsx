import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ArchivePrompt } from "./ArchivePrompt";

describe("ArchivePrompt", () => {
  it("shows the message and a link to the target", () => {
    render(
      <ArchivePrompt
        variant="card"
        message="Nice. 300+ more film puzzles."
        ctaLabel="Play another"
        href="/films/archive/2026-12-08"
      />,
    );
    expect(screen.getByText("Nice. 300+ more film puzzles.")).toBeTruthy();
    const link = screen.getByRole("link", { name: "Play another" });
    expect(link.getAttribute("href")).toBe("/films/archive/2026-12-08");
  });

  it("applies the variant class", () => {
    const { container } = render(
      <ArchivePrompt variant="pill" ctaLabel="Archive" href="/films/archive" />,
    );
    expect(container.firstElementChild?.className).toContain("archive-prompt--pill");
  });

  it("renders without a message (pill variant)", () => {
    render(<ArchivePrompt variant="pill" ctaLabel="Archive" href="/films/archive" badge="New" />);
    expect(screen.getByRole("link", { name: /Archive/ })).toBeTruthy();
    expect(screen.getByText("New")).toBeTruthy();
  });
});
