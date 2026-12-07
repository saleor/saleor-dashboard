import { type AnalyticsEventMap } from "@dashboard/components/ProductAnalytics/events";

type AppWidgetLinkClickedProperties = AnalyticsEventMap["app_widget_link_clicked"];

export const getAppWidgetLinkClickedProperties = (
  extension: {
    mountName?: string;
    isSaleorOfficial?: boolean;
    app: { identifier?: string | null };
  },
  link: AppWidgetLinkClickedProperties["link"],
): AppWidgetLinkClickedProperties => ({
  app_identifier: extension.app.identifier ?? "unknown",
  extension_origin:
    extension.isSaleorOfficial === undefined
      ? "unknown"
      : extension.isSaleorOfficial
        ? "saleor"
        : "third_party",
  link,
  mount: extension.mountName ?? "unknown",
});
