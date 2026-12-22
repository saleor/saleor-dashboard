import pulsePoster from "@assets/images/cover-big-pulse-by-saleor.png";

import { type AppPromotionLink, getAppPromotionLink } from "./getAppPromotionLink";

export const PULSE_MANIFEST_URL = "https://pulse.saleor.app/api/manifest";

/** App Store listing for open-source / non-cloud Dashboards. */
export const PULSE_APPS_STORE_URL = "https://apps.saleor.io/apps/pulse";

/** Official Pulse promo video from saleor.io (CORS-open CDN). */
export const PULSE_VIDEO_URL = "https://saleor.io/blog/20260716_pulse/pulse.mp4";

/** Local poster shown before the promo video loads / when autoplay is blocked. */
export const PULSE_POSTER_URL: string = pulsePoster;

/**
 * Cloud: deep-link into the Dashboard install flow for Pulse on the current env.
 * Open source: send merchants to the App Store listing (Pulse install is Cloud-hosted).
 * When Pulse is already installed, link to its extension page like any other app.
 */
export function getPulsePromotionLink(
  isCloudInstance: boolean,
  options?: { installedAppUrl?: string | null },
): AppPromotionLink {
  return getAppPromotionLink(
    { manifestUrl: PULSE_MANIFEST_URL, storeUrl: PULSE_APPS_STORE_URL },
    isCloudInstance,
    options,
  );
}
