import { ExtensionsUrls } from "@dashboard/extensions/urls";

export type AppPromotionLink =
  | { kind: "internal"; to: string; intent: "install" | "open" }
  | { kind: "external"; href: string; intent: "explore" };

export function getAppPromotionLink(
  { manifestUrl, storeUrl }: { manifestUrl: string; storeUrl: string },
  isCloudInstance: boolean,
  options?: { installedAppUrl?: string | null },
): AppPromotionLink {
  if (options?.installedAppUrl) {
    return {
      kind: "internal",
      to: options.installedAppUrl,
      intent: "open",
    };
  }

  if (isCloudInstance) {
    return {
      kind: "internal",
      to: ExtensionsUrls.resolveInstallCustomExtensionUrl(manifestUrl),
      intent: "install",
    };
  }

  return {
    kind: "external",
    href: storeUrl,
    intent: "explore",
  };
}
