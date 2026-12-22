import { IS_CLOUD_INSTANCE } from "@dashboard/config";
import { mcpPromotion } from "@dashboard/home/appPromotions";
import { getAppPromotionLink } from "@dashboard/home/getAppPromotionLink";
import { rippleActionMessages } from "@dashboard/ripples/messages";
import { type Ripple } from "@dashboard/ripples/types";

const link = getAppPromotionLink(mcpPromotion, IS_CLOUD_INSTANCE);
const mediaUrl = "https://saleor.io/blog/20261221_saleor-mcp-2/saleor-mcp";

export const mcpMedia = {
  kind: "video",
  src: mediaUrl + ".mp4",
  poster: mediaUrl + "-poster.jpg",
} as const;

export const rippleSaleorMcp: Ripple = {
  type: "newApp",
  ID: "saleor-mcp",
  TTL_seconds: 60 * 60 * 24 * 14,
  dateAdded: new Date(2026, 11, 22),
  content: {
    oneLiner: "Saleor MCP",
    contextual: "Connect your AI assistant to Saleor.",
    global:
      "Connect Claude Code, Codex, or another MCP client to Saleor. Ask questions about orders, update products, and review what your assistant did in Activity.",
  },
  media: mcpMedia,
  actions: [
    { label: rippleActionMessages.seeDocs, href: mcpPromotion.docsUrl },
    link.kind === "internal"
      ? { label: mcpPromotion.install, href: link.to }
      : { label: mcpPromotion.explore, href: link.href },
  ],
};
