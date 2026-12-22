import { PULSE_DOCS_URL } from "@dashboard/links";
import { rippleActionMessages as messages } from "@dashboard/ripples/messages";

import { PULSE_APPS_STORE_URL, PULSE_MANIFEST_URL } from "./getPulsePromotionLink";

export const pulsePromotion = {
  manifestUrl: PULSE_MANIFEST_URL,
  storeUrl: PULSE_APPS_STORE_URL,
  docsUrl: PULSE_DOCS_URL,
  install: messages.installPulse,
  open: messages.openPulse,
  explore: messages.explorePulse,
};
export type AppPromotion = typeof pulsePromotion;
export const mcpPromotion: AppPromotion = {
  manifestUrl: "https://mcp.saleor.app/api/manifest",
  storeUrl: "https://apps.saleor.io/apps/mcp",
  docsUrl: "https://docs.saleor.io/developer/app-store/apps/mcp/overview",
  install: messages.installMcp,
  open: messages.openMcp,
  explore: messages.exploreMcp,
};
export const appPromotions = new Map([
  ["saleor-pulse", pulsePromotion],
  ["saleor-mcp", mcpPromotion],
]);
