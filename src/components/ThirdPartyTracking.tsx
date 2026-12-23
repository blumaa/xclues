"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { GoogleAnalytics } from "@next/third-parties/google";
import { metaPixelInitScript, type TrackingIds } from "../config/thirdPartyTracking";

type Fbq = (...args: unknown[]) => void;

// App Router navigations don't reload the page, so Meta never sees them.
// The init script tracks the first page; this tracks every later route.
function useMetaPageViewOnNavigate(enabled: boolean) {
  const pathname = usePathname();
  const firstPath = useRef<string | null>(pathname);

  useEffect(() => {
    if (!enabled || pathname === firstPath.current) return;
    firstPath.current = null;
    const fbq = (window as unknown as { fbq?: Fbq }).fbq;
    if (typeof fbq === "function") fbq("track", "PageView");
  }, [enabled, pathname]);
}

// Loads Meta Pixel and GA4 for whichever ids are configured. Renders nothing
// when neither is set. GA4 tracks route changes itself (enhanced measurement).
export function ThirdPartyTracking({ ids }: { ids: TrackingIds }) {
  const { metaPixelId, gaMeasurementId } = ids;
  useMetaPageViewOnNavigate(Boolean(metaPixelId));

  return (
    <>
      {metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {metaPixelInitScript(metaPixelId)}
        </Script>
      )}
      {gaMeasurementId && <GoogleAnalytics gaId={gaMeasurementId} />}
    </>
  );
}
