// Third-party tracking ids (Meta Pixel, GA4). SSOT for whether either runs.
// Unset or malformed id = that tracker is off. Never throws: this module is
// bundled to the browser, and NEXT_PUBLIC_* values are inlined at build.

export interface TrackingIds {
  metaPixelId?: string;
  gaMeasurementId?: string;
}

const META_PIXEL_ID = /^\d+$/;
const GA_MEASUREMENT_ID = /^G-[A-Z0-9]+$/;

function valid(raw: string | undefined, pattern: RegExp): string | undefined {
  const id = raw?.trim();
  return id && pattern.test(id) ? id : undefined;
}

export function parseTrackingIds(raw: TrackingIds): TrackingIds {
  const ids: TrackingIds = {};
  const metaPixelId = valid(raw.metaPixelId, META_PIXEL_ID);
  const gaMeasurementId = valid(raw.gaMeasurementId, GA_MEASUREMENT_ID);
  if (metaPixelId) ids.metaPixelId = metaPixelId;
  if (gaMeasurementId) ids.gaMeasurementId = gaMeasurementId;
  return ids;
}

export function isTrackingEnabled(ids: TrackingIds): boolean {
  return Boolean(ids.metaPixelId || ids.gaMeasurementId);
}

// Meta's standard base code. Its init call already tracks the first PageView.
// The id is validated digits-only, so it cannot break out of the string.
export function metaPixelInitScript(pixelId: string): string {
  return (
    "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?" +
    "n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;" +
    "n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;" +
    "t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window," +
    "document,'script','https://connect.facebook.net/en_US/fbevents.js');" +
    `fbq('init','${pixelId}');fbq('track','PageView');`
  );
}

// Literal process.env references so Next inlines them at build.
export const trackingIds: TrackingIds = parseTrackingIds({
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
});
