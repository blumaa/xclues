// Conversion events for ad/analytics trackers (Meta Pixel, GA4).
// Each tracker is optional: it's absent when its id isn't configured or a
// blocker stopped it loading. Absent tracker = skip, never an error.

type Tracker = (...args: unknown[]) => void;

const META_EVENT_NAMES = {
  guess_submitted: "GuessSubmitted",
  genre_selected: "GenreSelected",
} as const;

export type ConversionEvent = keyof typeof META_EVENT_NAMES;

function tracker(name: "fbq" | "gtag"): Tracker | undefined {
  const fn = (window as unknown as Record<string, unknown>)[name];
  return typeof fn === "function" ? (fn as Tracker) : undefined;
}

export function trackConversion(event: ConversionEvent, params: { genre: string }): void {
  tracker("fbq")?.("trackCustom", META_EVENT_NAMES[event], params);
  tracker("gtag")?.("event", event, params);
}
