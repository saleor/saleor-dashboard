import { DashboardCard } from "@dashboard/components/Card";
import { Link } from "@dashboard/components/Link";
import { useAnalytics } from "@dashboard/components/ProductAnalytics/useAnalytics";
import { AppAvatar } from "@dashboard/extensions/components/AppAvatar/AppAvatar";
import { widgetMessages } from "@dashboard/extensions/messages";
import { ExtensionsUrls } from "@dashboard/extensions/urls";
import { getAppWidgetLinkClickedProperties } from "@dashboard/extensions/widgetAnalytics";
import useNavigator from "@dashboard/hooks/useNavigator";
import { Box, Text } from "@saleor/macaw-ui-next";
import { type ReactNode } from "react";
import { useIntl } from "react-intl";

import styles from "./AppWidgetCard.module.css";
import { type AppWidgetCardExtension } from "./appWidgetCardExtension";
import { resolveWidgetTitle } from "./resolveWidgetTitle";

interface AppWidgetCardProps {
  extension: AppWidgetCardExtension;
  children: ReactNode;
  contentMinHeight?: number;
  /** Rendered on the header row, right-aligned next to the app name. Revealed on hover/focus. */
  headerActions?: ReactNode;
  "data-test-id"?: string;
}

export const AppWidgetCard = ({
  extension,
  children,
  contentMinHeight,
  headerActions,
  "data-test-id": dataTestId,
}: AppWidgetCardProps) => {
  const navigate = useNavigator();
  const intl = useIntl();
  const { trackEvent } = useAnalytics();
  const logo = extension.app.brand?.logo.default;
  const appPageUrl = ExtensionsUrls.resolveViewManifestExtensionUrl(extension.app.id, {});
  const fallbackTitle = intl.formatMessage(widgetMessages.fallbackTitle);
  const widgetTitle = resolveWidgetTitle(extension, fallbackTitle);
  const appName = extension.app.name?.trim() ?? "";
  const ariaLabel =
    appName && appName !== widgetTitle
      ? intl.formatMessage(widgetMessages.headerAriaLabel, {
          extensionLabel: widgetTitle,
          appName,
        })
      : widgetTitle;
  const tooltipTitle = appName && appName !== widgetTitle ? appName : undefined;

  return (
    <DashboardCard gap={0} className={styles.card} data-test-id={dataTestId}>
      <DashboardCard.Header paddingTop={4} paddingBottom={2}>
        <Box className={styles.headerWrapper}>
          <Link
            href={appPageUrl}
            color="secondary"
            underline={false}
            inline={false}
            className={styles.headerLink}
            aria-label={ariaLabel}
            title={tooltipTitle}
            data-test-id="app-widget-card-header-link"
            onClick={() => {
              trackEvent(
                "app_widget_link_clicked",
                getAppWidgetLinkClickedProperties(extension, "widget_header"),
              );
              navigate(appPageUrl);
            }}
          >
            <AppAvatar
              variant="plain"
              size={6}
              logo={logo ? { source: logo } : undefined}
              flexShrink="0"
            />
            <Text size={3} className={styles.label}>
              {widgetTitle}
            </Text>
          </Link>
        </Box>
        {headerActions ? (
          <DashboardCard.Toolbar className={styles.headerActions}>
            {headerActions}
          </DashboardCard.Toolbar>
        ) : null}
      </DashboardCard.Header>
      <DashboardCard.Content paddingTop={0}>
        <Box
          display="flex"
          flexDirection="column"
          width="100%"
          height="100%"
          __minHeight={contentMinHeight}
        >
          {children}
        </Box>
      </DashboardCard.Content>
    </DashboardCard>
  );
};
