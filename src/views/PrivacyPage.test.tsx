import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PrivacyPage } from "./PrivacyPage";

describe("PrivacyPage analytics disclosure", () => {
  it("lists every field sent with a game event", () => {
    render(<PrivacyPage />);
    expect(screen.getByText(/random id for that one game/)).toBeInTheDocument();
    expect(screen.getByText(/site that sent you here/)).toBeInTheDocument();
    expect(screen.getByText(/how many games you have finished before/)).toBeInTheDocument();
  });

  it("explains the per-game id is not a tracking identifier", () => {
    render(<PrivacyPage />);
    expect(screen.getByText(/deleted from your browser once the game ends/)).toBeInTheDocument();
  });
});

describe("PrivacyPage third-party tracking disclosure", () => {
  it("keeps the no-third-party promise when no trackers are configured", () => {
    render(<PrivacyPage tracking={{}} />);
    expect(screen.getByText(/do not share this data with third-party analytics services/)).toBeInTheDocument();
    expect(screen.getByText(/Device fingerprints or tracking identifiers/)).toBeInTheDocument();
    expect(screen.queryByText(/Meta Pixel/)).toBeNull();
  });

  it("discloses Meta Pixel and Google Analytics when both are configured", () => {
    render(<PrivacyPage tracking={{ metaPixelId: "1", gaMeasurementId: "G-1" }} />);
    expect(screen.getByText(/Meta Pixel/)).toBeInTheDocument();
    expect(screen.getByText(/Google Analytics/)).toBeInTheDocument();
    expect(screen.queryByText(/do not share this data with third-party analytics services/)).toBeNull();
    expect(screen.queryByText(/Device fingerprints or tracking identifiers/)).toBeNull();
  });

  it("names only the tracker that is configured", () => {
    render(<PrivacyPage tracking={{ gaMeasurementId: "G-1" }} />);
    expect(screen.getByText(/Google Analytics/)).toBeInTheDocument();
    expect(screen.queryByText(/Meta Pixel/)).toBeNull();
  });
});
