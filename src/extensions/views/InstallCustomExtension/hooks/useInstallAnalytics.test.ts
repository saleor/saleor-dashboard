import { type AppManifestFragment } from "@dashboard/graphql";

import { getExtensionInstallProperties } from "./useInstallAnalytics";

const manifest: AppManifestFragment = {
  __typename: "Manifest",
  name: "Test App",
  identifier: "test-app",
  version: "1.0.0",
  about: null,
  permissions: [],
  dataPrivacy: null,
  dataPrivacyUrl: null,
  deprecationReason: null,
  homepageUrl: null,
  supportUrl: null,
  appUrl: "https://app.example.com/app?secret=abc",
  tokenTargetUrl: "https://app.example.com/api/register",
  brand: null,
  extensions: [],
  author: null,
  requiredSaleorVersion: null,
  webhooks: [
    {
      __typename: "AppManifestWebhook",
      name: "Orders",
      asyncEvents: [],
      syncEvents: [],
      targetUrl: "awssqs://key:secret@sqs.us-east-1.amazonaws.com/1/queue",
    },
  ],
};

describe("getExtensionInstallProperties", () => {
  it("sends the full manifest of a third-party app with every URL reduced to its host", () => {
    // Act
    const properties = getExtensionInstallProperties(
      manifest,
      "https://user:pass@app.example.com/api/manifest?key=1",
    );

    // Assert
    expect(properties.extension_origin).toBe("third_party");
    expect(properties.manifest_host).toBe("app.example.com");
    expect(properties.manifest?.appUrl).toBe("app.example.com");
    expect(properties.manifest?.webhooks[0].targetUrl).toBe("sqs.us-east-1.amazonaws.com");
    expect(properties.manifest?.name).toBe("Test App");
    expect(JSON.stringify(properties)).not.toMatch(/secret|key=|\/api\//);
  });

  it("sends only identity fields for an official Saleor app", () => {
    // Arrange
    const official: AppManifestFragment = {
      ...manifest,
      appUrl: "https://checkout.saleor.app/app",
      tokenTargetUrl: "https://checkout.saleor.app/api/register",
      webhooks: [],
    };

    // Act
    const properties = getExtensionInstallProperties(
      official,
      "https://checkout.saleor.app/api/manifest",
    );

    // Assert
    expect(properties).toEqual({
      extension_origin: "saleor",
      identifier: "test-app",
      manifest_host: "checkout.saleor.app",
      name: "Test App",
      version: "1.0.0",
    });
  });
});
