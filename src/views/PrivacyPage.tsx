"use client";

import Link from "next/link";
import { useSite } from "../providers/useSite";
import { XText, XHeading } from "../components/atoms";
import {
  isTrackingEnabled,
  trackingIds,
  type TrackingIds,
} from "../config/thirdPartyTracking";
import "./PrivacyPage.css";

function trackerNames({ metaPixelId, gaMeasurementId }: TrackingIds): string {
  return [metaPixelId && "Meta Pixel", gaMeasurementId && "Google Analytics"]
    .filter(Boolean)
    .join(" and ");
}

export function PrivacyPage({ tracking = trackingIds }: { tracking?: TrackingIds }) {
  const context = useSite();
  const siteName = context?.siteName || "xClues";
  const thirdParty = isTrackingEnabled(tracking);

  return (
    <div className="privacy-page">
      <XHeading level={1} responsive>
        Privacy Policy
      </XHeading>

      <div className="privacy-content">
        <XText size="md" weight="semibold">
          What We Collect
        </XText>
        <XText size="sm">
          To understand how people use {siteName} and improve the game, we record a minimal anonymous event each time a game is started, won, or lost:
        </XText>
        <ul className="privacy-list">
          <li><XText size="sm">Event type (started, won, or lost)</XText></li>
          <li><XText size="sm">Genre of the puzzle (films, music, books)</XText></li>
          <li><XText size="sm">Date of the puzzle</XText></li>
          <li><XText size="sm">Timestamp</XText></li>
          <li><XText size="sm">The site that sent you here, if known (for example, Reddit)</XText></li>
          <li>
            <XText size="sm">
              A random id for that one game, so we can tell how many games are started but not finished.
              It is created when you start a puzzle, is not linked to you or your other games, and is
              deleted from your browser once the game ends.
            </XText>
          </li>
          <li>
            <XText size="sm">
              When you start a game: how many games you have finished before on this site and how many
              days since your last one, counted from the stats already kept in your browser. Only the two
              numbers are sent, never an id, so we can tell new players from returning ones without
              knowing who you are.
            </XText>
          </li>
        </ul>

        <div className="privacy-section-heading">
          <XText size="md" weight="semibold">
            What We Don't Collect
          </XText>
        </div>
        <ul className="privacy-list">
          <li><XText size="sm">Your name or email (unless you contact us or sign up)</XText></li>
          {!thirdParty && <li><XText size="sm">Your location</XText></li>}
          {!thirdParty && (
            <li><XText size="sm">Device fingerprints or tracking identifiers</XText></li>
          )}
          <li><XText size="sm">Any information you don't voluntarily provide</XText></li>
        </ul>

        <div className="privacy-section-heading">
          <XText size="md" weight="semibold">
            Local Storage
          </XText>
        </div>
        <XText size="sm">
          Your game progress and statistics are stored locally in your browser.
          This data never leaves your device unless you choose to share it.
        </XText>

        <div className="privacy-section-heading">
          <XText size="md" weight="semibold">
            Where Events Are Stored
          </XText>
        </div>
        <XText size="sm">
          Game events are stored in our own Supabase database.
          {!thirdParty && " We do not share this data with third-party analytics services."}
        </XText>

        {thirdParty && (
          <>
            <div className="privacy-section-heading">
              <XText size="md" weight="semibold">
                Third-Party Analytics
              </XText>
            </div>
            <XText size="sm">
              We use {trackerNames(tracking)} to measure visits and how well our ads work. These
              services set cookies and receive your IP address, browser details, and the pages you
              visit, and may use that to estimate your general location. Their own privacy policies
              apply to that data. You can block them with your browser&apos;s tracking protection or
              an ad blocker; the game works the same without them.
            </XText>
          </>
        )}

        <div className="privacy-section-heading">
          <XText size="md" weight="semibold">
            Your Rights
          </XText>
        </div>
        <XText size="sm">
          Analytics data is anonymized and cannot be traced back to you personally.
          If you have questions or concerns, contact us at{" "}
          <a href="mailto:blumaa@gmail.com">blumaa@gmail.com</a>.
        </XText>

        <div className="privacy-section-heading">
          <XText size="md" weight="semibold">
            Changes
          </XText>
        </div>
        <XText size="sm">
          We may update this policy occasionally. Check back for the latest version.
        </XText>
      </div>

      <div className="privacy-back-link-wrapper">
        <Link href="/" className="privacy-back-link">
          <XText size="sm" semantic="primary">
            Back to Game
          </XText>
        </Link>
      </div>
    </div>
  );
}
