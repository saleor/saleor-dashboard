import { getAppWidgetLinkClickedProperties } from "./widgetAnalytics";

describe("getAppWidgetLinkClickedProperties", () => {
  it("describes a third-party widget link", () => {
    // Act
    const result = getAppWidgetLinkClickedProperties(
      {
        mountName: "ORDER_DETAILS_WIDGETS",
        isSaleorOfficial: false,
        app: { identifier: "com.acme.app" },
      },
      "popup",
    );

    // Assert
    expect(result).toEqual({
      app_identifier: "com.acme.app",
      extension_origin: "third_party",
      link: "popup",
      mount: "ORDER_DETAILS_WIDGETS",
    });
  });

  it("falls back to unknown when the card lacks analytics fields", () => {
    // Act
    const result = getAppWidgetLinkClickedProperties({ app: {} }, "widget_header");

    // Assert
    expect(result).toEqual({
      app_identifier: "unknown",
      extension_origin: "unknown",
      link: "widget_header",
      mount: "unknown",
    });
  });
});
