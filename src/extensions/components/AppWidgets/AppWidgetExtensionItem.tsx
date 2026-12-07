import { Link } from "@dashboard/components/Link";
import { useAnalytics } from "@dashboard/components/ProductAnalytics/useAnalytics";
import { APP_VERSION } from "@dashboard/config";
import { AppWidgetCard } from "@dashboard/extensions/components/AppWidgetCard/AppWidgetCard";
import { IframePost } from "@dashboard/extensions/components/IframePost/IframePost";
import { appExtensionManifestOptionsSchema } from "@dashboard/extensions/domain/app-extension-manifest-options";
import { isUrlAbsolute } from "@dashboard/extensions/isUrlAbsolute";
import { extensionActions } from "@dashboard/extensions/messages";
import { InlineExtensionPreferenceControls } from "@dashboard/extensions/preferences/InlineExtensionPreferenceControls";
import { type ExtensionWithParams } from "@dashboard/extensions/types";
import { type AppDetailsUrlMountQueryParams, ExtensionsUrls } from "@dashboard/extensions/urls";
import { AppFrame } from "@dashboard/extensions/views/ViewManifestExtension/components/AppFrame/AppFrame";
import { getAppWidgetLinkClickedProperties } from "@dashboard/extensions/widgetAnalytics";
import { type ThemeType } from "@saleor/app-sdk/app-bridge";
import { Box, Skeleton, Text } from "@saleor/macaw-ui-next";
import { ExternalLink } from "lucide-react";
import { type ReactNode } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import styles from "./AppWidgetExtensionItem.module.css";

interface AppWidgetExtensionItemProps {
  extension: ExtensionWithParams;
  params: AppDetailsUrlMountQueryParams;
  theme: ThemeType | undefined;
}

export const AppWidgetExtensionItem = ({
  extension,
  params,
  theme,
}: AppWidgetExtensionItemProps) => {
  const intl = useIntl();
  const { trackEvent } = useAnalytics();
  const settingsValidation = appExtensionManifestOptionsSchema.safeParse(extension.settings);

  if (!settingsValidation.success) {
    return (
      <Box>
        <Text>
          <FormattedMessage id="rAJe+i" defaultMessage="Error rendering extension" />
        </Text>
      </Box>
    );
  }

  const settings = settingsValidation.data;

  const renderWithControls = (children: ReactNode) => (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      gap={2}
      className={styles.hoverRow}
    >
      <Box>{children}</Box>
      <Box className={styles.hoverControls}>
        <InlineExtensionPreferenceControls extension={extension} />
      </Box>
    </Box>
  );

  if (extension.targetName !== "WIDGET") {
    let title: string;
    let suffix: ReactNode;
    let link: "app_page" | "new_tab" | "popup";

    switch (extension.targetName) {
      case "APP_PAGE":
        title = intl.formatMessage(extensionActions.redirectToAppPage);
        suffix = null;
        link = "app_page";
        break;
      case "NEW_TAB":
        title = intl.formatMessage(extensionActions.openInNewTab);
        suffix = (
          <>
            {" "}
            <ExternalLink style={{ width: 16, height: 16, verticalAlign: "text-bottom" }} />
          </>
        );
        link = "new_tab";
        break;
      case "POPUP":
        title = intl.formatMessage(extensionActions.openInPopup);
        suffix = "...";
        link = "popup";
        break;
    }

    const onClick = () => {
      trackEvent("app_widget_link_clicked", getAppWidgetLinkClickedProperties(extension, link));
      extension.open(params);
    };

    return (
      <Box paddingX={6} data-test-id="app-widget-text">
        {renderWithControls(
          <Link onClick={onClick} title={title}>
            {extension.label}
            {suffix}
          </Link>,
        )}
      </Box>
    );
  }

  if (extension.fromCache) {
    // Snapshot extension has no real access token yet — show a loader and wait
    // for the background revalidation. Mounting the iframe now would POST/handshake
    // an empty token and crash the app with "Invalid JWT".
    return (
      <AppWidgetCard extension={extension}>
        <Skeleton />
      </AppWidgetCard>
    );
  }

  const isIframePost = settings?.widgetTarget?.method === "POST";
  const extensionUrl = isUrlAbsolute(extension.url)
    ? extension.url
    : `${extension.app.appUrl ?? ""}${extension.url}`;
  const appIframeUrl = ExtensionsUrls.resolveAppIframeUrl(extension.app.id, extensionUrl, {
    id: extension.app.id,
    theme: theme!,
  });

  return (
    <AppWidgetCard
      extension={extension}
      headerActions={<InlineExtensionPreferenceControls extension={extension} />}
    >
      {isIframePost ? (
        <IframePost
          autoHeight
          appId={extension.app.id}
          accessToken={extension.accessToken}
          extensionId={extension.id}
          extensionUrl={extensionUrl}
          params={params}
          refetch={extension.refetch}
        />
      ) : (
        <AppFrame
          target="WIDGET"
          autoHeight
          src={appIframeUrl}
          appToken={extension.accessToken}
          appId={extension.app.id}
          dashboardVersion={APP_VERSION}
          params={params}
          // Keeps the widget's JWT fresh on a long-open dashboard, which also
          // keeps the token a co-located `openPopup` popup will use current.
          refetch={extension.refetch}
        />
      )}
    </AppWidgetCard>
  );
};
