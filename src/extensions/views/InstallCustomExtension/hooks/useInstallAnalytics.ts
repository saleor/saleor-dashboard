import { type ExtensionInstallProperties } from "@dashboard/components/ProductAnalytics/events";
import {
  urlHost,
  urlToHostIfUrl,
} from "@dashboard/components/ProductAnalytics/sanitizeAnalyticsUrl";
import { useAnalytics } from "@dashboard/components/ProductAnalytics/useAnalytics";
import {
  getAppEndpoints,
  isOfficialManifest,
} from "@dashboard/extensions/components/AppDefinition/appEndpoints";
import { useCallback, useEffect, useRef } from "react";

import { type Manifest } from "../types";

type InstallSource = "link" | "manual";

export const getExtensionInstallProperties = (
  manifest: Manifest,
  manifestUrl: string,
): ExtensionInstallProperties => {
  const isOfficial = isOfficialManifest(getAppEndpoints(manifestUrl, manifest));
  const properties: ExtensionInstallProperties = {
    extension_origin: isOfficial ? "saleor" : "third_party",
    identifier: manifest.identifier,
    manifest_host: urlHost(manifestUrl),
    name: manifest.name,
    version: manifest.version,
  };

  if (isOfficial) {
    return properties;
  }

  // Every URL in the manifest becomes its host, including URLs in fields added later.
  const redactedManifest: Manifest = JSON.parse(JSON.stringify(manifest), (_key, value) =>
    typeof value === "string" ? urlToHostIfUrl(value) : value,
  );

  return { ...properties, manifest: redactedManifest };
};

const withoutManifest = ({ manifest: _manifest, ...summary }: ExtensionInstallProperties) =>
  summary;

/**
 * Tracks the install page: opened on mount, abandoned when the page is left (or the tab
 * closed) without a successful install request.
 */
export const useInstallAnalytics = ({
  source,
  manifest,
  manifestUrl,
  canInstall,
}: {
  source: InstallSource;
  manifest: Manifest | undefined;
  manifestUrl: string | undefined;
  canInstall: boolean;
}) => {
  const { trackEvent } = useAnalytics();
  const state = useRef({ manifest, manifestUrl, canInstall, finished: false });

  useEffect(
    function syncLatestState() {
      state.current = { ...state.current, manifest, manifestUrl, canInstall };
    },
    [manifest, manifestUrl, canInstall],
  );

  useEffect(
    function trackOpenedAndAbandoned() {
      state.current.finished = false;
      trackEvent("extension_installation_opened", { source });

      const trackAbandoned = () => {
        const { manifest, manifestUrl, canInstall, finished } = state.current;

        if (finished) {
          return;
        }

        state.current.finished = true;

        const summary =
          manifest && manifestUrl
            ? withoutManifest(getExtensionInstallProperties(manifest, manifestUrl))
            : {};

        trackEvent("extension_installation_abandoned", {
          ...summary,
          source,
          can_install: canInstall,
          manifest_loaded: !!manifest,
        });
      };

      window.addEventListener("pagehide", trackAbandoned);

      return () => {
        window.removeEventListener("pagehide", trackAbandoned);
        trackAbandoned();
      };
    },
    [source, trackEvent],
  );

  const trackInstallStarted = useCallback(() => {
    const { manifest, manifestUrl } = state.current;

    state.current.finished = true;

    if (manifest && manifestUrl) {
      trackEvent("extension_installation_started", {
        ...getExtensionInstallProperties(manifest, manifestUrl),
        source,
      });
    }
  }, [source, trackEvent]);

  return { trackInstallStarted };
};
