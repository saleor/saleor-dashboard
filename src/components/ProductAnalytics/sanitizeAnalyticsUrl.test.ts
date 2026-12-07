import {
  sanitizeAnalyticsPath,
  sanitizeAnalyticsUrl,
  urlHost,
  urlToHostIfUrl,
} from "./sanitizeAnalyticsUrl";

describe("sanitizeAnalyticsPath", () => {
  it.each([
    ["/products/UHJvZHVjdDoxMjM%3D", "/products/:id"],
    ["/orders/T3JkZXI6MTIz", "/orders/:id"],
    ["/staff/550e8400-e29b-41d4-a716-446655440000", "/staff/:id"],
    ["/orders/12345", "/orders/:id"],
  ])("replaces the entity ID in %s", (pathname, expected) => {
    // Act
    const result = sanitizeAnalyticsPath(pathname);

    // Assert
    expect(result).toBe(expected);
  });

  it.each(["/configuration/taxes", "/models/my-custom-model", "/extensions/installed"])(
    "preserves the human-readable path %s",
    pathname => {
      // Act
      const result = sanitizeAnalyticsPath(pathname);

      // Assert
      expect(result).toBe(pathname);
    },
  );
});

describe("sanitizeAnalyticsUrl", () => {
  it("removes query parameters, fragments, and entity IDs", () => {
    // Arrange
    const url = "https://example.com/orders/T3JkZXI6MTIz?q=customer@example.com#details";

    // Act
    const result = sanitizeAnalyticsUrl(url);

    // Assert
    expect(result).toBe("https://example.com/orders/:id");
  });

  it("sanitizes relative URLs", () => {
    // Act
    const result = sanitizeAnalyticsUrl("/products/UHJvZHVjdDoxMjM%3D?tab=variants");

    // Assert
    expect(result).toBe("/products/:id");
  });
});

describe("urlHost", () => {
  it.each([
    [
      "awssqs://AKIAKEY:se%2Fcret@sqs.us-east-1.amazonaws.com/123/queue",
      "sqs.us-east-1.amazonaws.com",
    ],
    ["https://user:pass@example.com:8443/api?token=abc#frag", "example.com:8443"],
    ["not a url", "invalid"],
  ])("keeps only the host of %s", (value, expected) => {
    // Act
    const result = urlHost(value);

    // Assert
    expect(result).toBe(expected);
  });
});

describe("urlToHostIfUrl", () => {
  it.each([
    ["https://app.example.com/app?secret=abc", "app.example.com"],
    ["/widget?token=abc", "relative"],
    ["Plain description text", "Plain description text"],
  ])("maps %s", (value, expected) => {
    // Act
    const result = urlToHostIfUrl(value);

    // Assert
    expect(result).toBe(expected);
  });
});
