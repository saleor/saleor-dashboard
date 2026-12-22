import { ExtensionsUrls } from "@dashboard/extensions/urls";

import { mcpPromotion } from "./appPromotions";
import { getAppPromotionLink } from "./getAppPromotionLink";
import {
  getPulsePromotionLink,
  PULSE_APPS_STORE_URL,
  PULSE_MANIFEST_URL,
} from "./getPulsePromotionLink";

describe("getPulsePromotionLink", () => {
  it("returns the in-dashboard Pulse install path on cloud", () => {
    // Arrange & Act
    const link = getPulsePromotionLink(true);

    // Assert
    expect(link).toEqual({
      kind: "internal",
      to: ExtensionsUrls.resolveInstallCustomExtensionUrl(PULSE_MANIFEST_URL),
      intent: "install",
    });
  });

  it("returns the App Store URL for open-source instances", () => {
    // Arrange & Act
    const link = getPulsePromotionLink(false);

    // Assert
    expect(link).toEqual({
      kind: "external",
      href: PULSE_APPS_STORE_URL,
      intent: "explore",
    });
  });

  it("returns the installed app page when Pulse is already installed", () => {
    // Arrange & Act
    const link = getPulsePromotionLink(true, { installedAppUrl: "/extensions/app/pulse-id" });

    // Assert
    expect(link).toEqual({
      kind: "internal",
      to: "/extensions/app/pulse-id",
      intent: "open",
    });
  });
});

describe("Saleor MCP promotion", () => {
  it("installs on Cloud, links to the App Store elsewhere and opens an installed app", () => {
    // Arrange
    const installedAppUrl = "/extensions/app/mcp-id";
    // Act
    const cloud = getAppPromotionLink(mcpPromotion, true);
    const external = getAppPromotionLink(mcpPromotion, false);
    const installed = getAppPromotionLink(mcpPromotion, true, { installedAppUrl });

    // Assert
    expect(cloud).toEqual({
      kind: "internal",
      intent: "install",
      to: ExtensionsUrls.resolveInstallCustomExtensionUrl("https://mcp.saleor.app/api/manifest"),
    });
    expect(external).toEqual({
      kind: "external",
      intent: "explore",
      href: "https://apps.saleor.io/apps/mcp",
    });
    expect(installed).toEqual({ kind: "internal", intent: "open", to: installedAppUrl });
  });
});
