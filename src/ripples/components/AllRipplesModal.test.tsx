import { type useFeedbackSurvey } from "@dashboard/components/Sidebar/user/useFeedbackSurvey";
import { type useRippleStorage } from "@dashboard/ripples/hooks/useRipplesStorage";
import { type Ripple } from "@dashboard/ripples/types";
import { Text, ThemeProvider } from "@saleor/macaw-ui-next";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "jotai";
import { type ReactNode, StrictMode } from "react";
import { defineMessage } from "react-intl";
import { MemoryRouter } from "react-router-dom";

import { getRipplesSortedAndGroupedByMonths, RippleGlobalDescription } from "./AllRipplesModal";

// JSDOM does not provide structuredClone.
if (!global.structuredClone) {
  global.structuredClone = value => JSON.parse(JSON.stringify(value));
}

const mockNavigate = jest.fn();
const mockOnChange = jest.fn();
const mockTrackEvent = jest.fn();
const mockSetManuallyHidden = jest.fn();
const mockOpenSurvey = jest.fn();
const availableFeedbackSurvey = (): ReturnType<typeof useFeedbackSurvey> => ({
  isAvailable: true,
  canOpenSurvey: true,
  openSurvey: mockOpenSurvey,
});
const mockFeedbackSurvey = jest.fn<
  ReturnType<typeof useFeedbackSurvey>,
  Parameters<typeof useFeedbackSurvey>
>(availableFeedbackSurvey);

jest.mock("@dashboard/components/Sidebar/user/useFeedbackSurvey", () => ({
  useFeedbackSurvey: (...args: Parameters<typeof useFeedbackSurvey>) => mockFeedbackSurvey(...args),
}));

jest.mock("@dashboard/hooks/useNavigator", () => ({
  __esModule: true,
  default: jest.fn(() => mockNavigate),
}));

jest.mock("@dashboard/components/ProductAnalytics/useAnalytics", () => ({
  useAnalytics: jest.fn(() => ({
    trackEvent: mockTrackEvent,
  })),
}));

jest.mock("@dashboard/ripples/hooks/useRipplesStorage", () => ({
  useRippleStorage: jest.fn(() => ({
    hideAllRipples: jest.fn(),
    setManuallyHidden: mockSetManuallyHidden,
  })),
}));

jest.mock("@dashboard/home/useAppPromotionLink", () => ({
  useAppPromotionLink: jest.fn(() => ({
    kind: "internal",
    to: "/extensions/app/install?manifestUrl=https%3A%2F%2Fpulse.saleor.app%2Fapi%2Fmanifest",
    intent: "install",
  })),
}));

jest.mock("@dashboard/ripples/allRipples", () => ({
  allRipples: [
    {
      type: "newApp",
      ID: "saleor-pulse",
      dateAdded: new Date(2026, 6, 31),
      content: {
        oneLiner: "Saleor Pulse",
        global: "Analytics on your homepage.",
        contextual: "See real-time store analytics.",
      },
      TTL_seconds: 3600,
      actions: [
        {
          label: {
            defaultMessage: "Install Pulse",
            id: "testInstallPulse",
          },
          href: "/extensions/app/install?manifestUrl=https%3A%2F%2Fpulse.saleor.app%2Fapi%2Fmanifest",
        },
      ],
    },
  ],
}));

const { AllRipplesModal } = jest.requireActual(
  "./AllRipplesModal",
) as typeof import("./AllRipplesModal");

const Wrapper = ({ children }: { children: ReactNode }) => (
  <MemoryRouter initialEntries={["/"]}>
    <ThemeProvider>{children}</ThemeProvider>
  </MemoryRouter>
);

const createMockRipple = (id: string, dateAdded: Date, overrides?: Partial<Ripple>): Ripple => ({
  type: "feature",
  ID: id,
  dateAdded,
  content: {
    oneLiner: `One liner for ${id}`,
    global: `Global content for ${id}`,
    contextual: `Contextual content for ${id}`,
  },
  TTL_seconds: 30,
  ...overrides,
});

describe("getRipplesSortedAndGroupedByMonths", () => {
  it("should return empty object for empty array", () => {
    // Arrange
    const ripples: Ripple[] = [];

    // Act
    const result = getRipplesSortedAndGroupedByMonths(ripples);

    // Assert
    expect(result).toEqual({});
  });

  it("should group ripples by month and year", () => {
    // Arrange
    const ripples: Ripple[] = [
      createMockRipple("ripple1", new Date(2024, 0, 15)), // January 2024
      createMockRipple("ripple2", new Date(2024, 1, 20)), // February 2024
      createMockRipple("ripple3", new Date(2024, 0, 10)), // January 2024
    ];

    // Act
    const result = getRipplesSortedAndGroupedByMonths(ripples);

    // Assert
    expect(Object.keys(result)).toHaveLength(2);
    expect(result["2024 January"]).toHaveLength(2);
    expect(result["2024 February"]).toHaveLength(1);
  });

  it("should sort ripples by date in descending order (newest first)", () => {
    // Arrange
    const ripples: Ripple[] = [
      createMockRipple("ripple1", new Date(2024, 0, 10)), // January 10, 2024
      createMockRipple("ripple2", new Date(2024, 0, 20)), // January 20, 2024
      createMockRipple("ripple3", new Date(2024, 0, 15)), // January 15, 2024
    ];

    // Act
    const result = getRipplesSortedAndGroupedByMonths(ripples);

    // Assert
    const januaryRipples = result["2024 January"];

    expect(januaryRipples[0].ripple.ID).toBe("ripple2"); // January 20 (newest)
    expect(januaryRipples[1].ripple.ID).toBe("ripple3"); // January 15
    expect(januaryRipples[2].ripple.ID).toBe("ripple1"); // January 10 (oldest)
  });

  it("should create correct month keys and date displays", () => {
    // Arrange
    const ripples: Ripple[] = [
      createMockRipple("ripple1", new Date(2024, 0, 15)), // January 2024
      createMockRipple("ripple2", new Date(2023, 11, 20)), // December 2023
    ];

    // Act
    const result = getRipplesSortedAndGroupedByMonths(ripples);

    // Assert
    expect(result["2024 January"]).toBeDefined();
    expect(result["2023 December"]).toBeDefined();

    expect(result["2024 January"][0].dateDisplay).toBe("Jan 2024");
    expect(result["2023 December"][0].dateDisplay).toBe("Dec 2023");
  });

  it("should handle ripples from different years correctly", () => {
    // Arrange
    const ripples: Ripple[] = [
      createMockRipple("ripple1", new Date(2024, 5, 15)), // June 2024
      createMockRipple("ripple2", new Date(2023, 5, 20)), // June 2023
      createMockRipple("ripple3", new Date(2025, 5, 10)), // June 2025
    ];

    // Act
    const result = getRipplesSortedAndGroupedByMonths(ripples);

    // Assert
    expect(Object.keys(result)).toHaveLength(3);
    expect(result["2024 June"]).toHaveLength(1);
    expect(result["2023 June"]).toHaveLength(1);
    expect(result["2025 June"]).toHaveLength(1);
  });

  it("should preserve original ripple data in the result", () => {
    // Arrange
    const originalRipple = createMockRipple("test-ripple", new Date(2024, 0, 15));
    const ripples: Ripple[] = [originalRipple];

    // Act
    const result = getRipplesSortedAndGroupedByMonths(ripples);

    // Assert
    const groupedRipple = result["2024 January"][0];

    expect(groupedRipple.ripple).toEqual(originalRipple);
    expect(groupedRipple.ripple.ID).toBe("test-ripple");
    expect(groupedRipple.ripple.content.oneLiner).toBe("One liner for test-ripple");
  });

  it("should handle single ripple correctly", () => {
    // Arrange
    const ripples: Ripple[] = [
      createMockRipple("single-ripple", new Date(2024, 3, 10)), // April 2024
    ];

    // Act
    const result = getRipplesSortedAndGroupedByMonths(ripples);

    // Assert
    expect(Object.keys(result)).toHaveLength(1);
    expect(result["2024 April"]).toHaveLength(1);
    expect(result["2024 April"][0].ripple.ID).toBe("single-ripple");
    expect(result["2024 April"][0].dateDisplay).toBe("Apr 2024");
  });

  it("should handle ripples with same date correctly", () => {
    // Arrange
    const sameDate = new Date(2024, 2, 15); // March 15, 2024
    const ripples: Ripple[] = [
      createMockRipple("ripple1", sameDate),
      createMockRipple("ripple2", sameDate),
      createMockRipple("ripple3", sameDate),
    ];

    // Act
    const result = getRipplesSortedAndGroupedByMonths(ripples);

    // Assert
    expect(Object.keys(result)).toHaveLength(1);
    expect(result["2024 March"]).toHaveLength(3);
    result["2024 March"].forEach(item => {
      expect(item.dateDisplay).toBe("Mar 2024");
    });
  });
});

describe("RippleGlobalDescription", () => {
  it("renders string content", () => {
    // Arrange
    render(<RippleGlobalDescription content="Plain description text" />);

    // Assert
    expect(screen.getByText("Plain description text")).toBeInTheDocument();
  });

  it("renders nested Text content", () => {
    // Arrange
    render(
      <RippleGlobalDescription content={<Text>Rich description with nested formatting</Text>} />,
    );

    // Assert
    expect(screen.getByText("Rich description with nested formatting")).toBeInTheDocument();
  });
});

describe("Ripple actions", () => {
  const mockLabel = defineMessage({
    defaultMessage: "Test Action",
    id: "MH1qA1",
  });

  it("should support actions with href for external links", () => {
    // Arrange
    const ripple = createMockRipple("ripple-with-href", new Date(2024, 0, 15), {
      actions: [
        {
          label: mockLabel,
          href: "https://example.com/docs",
        },
      ],
    });

    // Assert
    expect(ripple.actions).toHaveLength(1);
    expect(ripple.actions![0].href).toBe("https://example.com/docs");
    expect(ripple.actions![0].onClick).toBeUndefined();
  });

  it("should support actions with onClick for in-app actions", () => {
    // Arrange
    const mockOnClick = jest.fn();
    const ripple = createMockRipple("ripple-with-onclick", new Date(2024, 0, 15), {
      actions: [
        {
          label: mockLabel,
          onClick: mockOnClick,
        },
      ],
    });

    // Assert
    expect(ripple.actions).toHaveLength(1);
    expect(ripple.actions![0].onClick).toBe(mockOnClick);
    expect(ripple.actions![0].href).toBeUndefined();
  });

  it("should support hideInModal flag to filter actions in global modal", () => {
    // Arrange
    const ripple = createMockRipple("ripple-with-hidden-action", new Date(2024, 0, 15), {
      actions: [
        {
          label: mockLabel,
          onClick: jest.fn(),
          hideInModal: true,
        },
        {
          label: defineMessage({
            defaultMessage: "Visible Action",
            id: "NJ9ngY",
          }),
          href: "https://example.com",
        },
      ],
    });

    // Act
    const visibleActions = ripple.actions!.filter(action => !action.hideInModal);

    // Assert
    expect(ripple.actions).toHaveLength(2);
    expect(visibleActions).toHaveLength(1);
    expect(visibleActions[0].href).toBe("https://example.com");
  });

  it("should enforce that action has either href or onClick (mutually exclusive)", () => {
    // Arrange
    const rippleWithHref = createMockRipple("with-href", new Date(2024, 0, 15), {
      actions: [{ label: mockLabel, href: "https://example.com" }],
    });
    const rippleWithOnClick = createMockRipple("with-onclick", new Date(2024, 0, 15), {
      actions: [{ label: mockLabel, onClick: jest.fn() }],
    });

    // Assert - each action type has its required property
    expect(rippleWithHref.actions![0]).toHaveProperty("href");
    expect(rippleWithOnClick.actions![0]).toHaveProperty("onClick");

    // Note: TypeScript enforces that actions cannot have both href and onClick,
    // and cannot have neither. This is enforced at compile time via the RippleAction union type.
  });
});

describe("AllRipplesModal", () => {
  const { useAppPromotionLink } = jest.requireMock("@dashboard/home/useAppPromotionLink") as {
    useAppPromotionLink: jest.Mock;
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useAppPromotionLink.mockReturnValue({
      kind: "internal",
      to: "/extensions/app/install?manifestUrl=https%3A%2F%2Fpulse.saleor.app%2Fapi%2Fmanifest",
      intent: "install",
    });
    mockFeedbackSurvey.mockImplementation(availableFeedbackSurvey);
  });

  it("closes the modal and opens the feature request survey from the footer", async () => {
    // Arrange
    const user = userEvent.setup();

    render(<AllRipplesModal open onChange={mockOnChange} />, { wrapper: Wrapper });

    // Act
    await user.click(screen.getByRole("button", { name: "Share feedback" }));

    // Assert
    expect(mockOnChange).toHaveBeenCalledWith(false);
    expect(mockFeedbackSurvey).toHaveBeenCalledWith("feature_request");
    expect(mockOpenSurvey).toHaveBeenCalledWith({ source: "whats_new" });
    expect(mockOnChange.mock.invocationCallOrder[0]).toBeLessThan(
      mockOpenSurvey.mock.invocationCallOrder[0],
    );
    expect(screen.queryByRole("link", { name: "Suggest a change" })).not.toBeInTheDocument();
  });

  it("links to a new GitHub issue when the feature request survey cannot open", () => {
    // Arrange
    mockFeedbackSurvey.mockReturnValue({
      isAvailable: true,
      canOpenSurvey: false,
      openSurvey: mockOpenSurvey,
    });

    // Act
    render(<AllRipplesModal open onChange={mockOnChange} />, { wrapper: Wrapper });

    // Assert
    expect(screen.getByRole("link", { name: "Suggest a change" })).toHaveAttribute(
      "href",
      "https://github.com/saleor/saleor-dashboard/issues/new",
    );
    expect(screen.queryByRole("button", { name: "Share feedback" })).not.toBeInTheDocument();
  });

  it("tracks each modal open once", () => {
    // Arrange
    const { rerender } = render(<AllRipplesModal open onChange={mockOnChange} />, {
      wrapper: Wrapper,
    });

    // Act
    rerender(<AllRipplesModal open onChange={mockOnChange} />);
    rerender(<AllRipplesModal open={false} onChange={mockOnChange} />);
    rerender(<AllRipplesModal open onChange={mockOnChange} />);

    // Assert
    expect(mockTrackEvent).toHaveBeenCalledTimes(2);
    expect(mockTrackEvent).toHaveBeenNthCalledWith(1, "ripples.modal-opened");
    expect(mockTrackEvent).toHaveBeenNthCalledWith(2, "ripples.modal-opened");
    expect(mockSetManuallyHidden).toHaveBeenCalledTimes(2);
  });

  it("tracks each open once with real storage updates in Strict Mode", () => {
    // Arrange
    const { useRippleStorage: realUseRippleStorage } = jest.requireActual<{
      useRippleStorage: typeof useRippleStorage;
    }>("@dashboard/ripples/hooks/useRipplesStorage");

    const { useRippleStorage: mockUseRippleStorage } = jest.requireMock<{
      useRippleStorage: jest.MockedFunction<typeof useRippleStorage>;
    }>("@dashboard/ripples/hooks/useRipplesStorage");

    mockUseRippleStorage.mockImplementation(realUseRippleStorage);
    localStorage.clear();

    // Bound a regression so an event loop fails instead of hanging the test.
    mockTrackEvent.mockImplementation(() => {
      if (mockTrackEvent.mock.calls.length > 5) {
        throw new Error("Repeated modal-open events");
      }
    });

    try {
      const { rerender } = render(<AllRipplesModal open={false} onChange={mockOnChange} />, {
        wrapper: ({ children }) => (
          <StrictMode>
            <Provider>
              <Wrapper>{children}</Wrapper>
            </Provider>
          </StrictMode>
        ),
      });

      // Act
      rerender(<AllRipplesModal open onChange={mockOnChange} />);
      rerender(<AllRipplesModal open onChange={mockOnChange} />);
      rerender(<AllRipplesModal open={false} onChange={mockOnChange} />);
      rerender(<AllRipplesModal open onChange={mockOnChange} />);

      // Assert
      expect(mockTrackEvent).toHaveBeenCalledTimes(2);
      expect(mockTrackEvent).toHaveBeenCalledWith("ripples.modal-opened");
    } finally {
      mockUseRippleStorage.mockImplementation(() => ({
        hideAllRipples: jest.fn(),
        setManuallyHidden: mockSetManuallyHidden,
        setFirstSeenFlag: jest.fn(),
        getShouldShow: jest.fn(),
      }));
      mockTrackEvent.mockReset();
    }
  });

  it("closes the modal and navigates when an internal action link is clicked", async () => {
    // Arrange
    const user = userEvent.setup();

    render(<AllRipplesModal open onChange={mockOnChange} />, { wrapper: Wrapper });

    // Act
    await user.click(screen.getByRole("link", { name: "Install Pulse" }));

    // Assert
    expect(mockOnChange).toHaveBeenCalledWith(false);
    expect(mockNavigate).toHaveBeenCalledWith(
      "/extensions/app/install?manifestUrl=https%3A%2F%2Fpulse.saleor.app%2Fapi%2Fmanifest",
    );
  });

  it("does not expose the static install link while checking installed apps", () => {
    // Arrange
    useAppPromotionLink.mockReturnValue(null);
    // Act
    render(<AllRipplesModal open onChange={mockOnChange} />, { wrapper: Wrapper });
    // Assert
    expect(screen.queryByRole("link", { name: "Install Pulse" })).not.toBeInTheDocument();
    expect(screen.getByText("Saleor Pulse")).toBeInTheDocument();
  });

  it("opens Pulse directly when it is already installed", async () => {
    // Arrange
    useAppPromotionLink.mockReturnValue({
      kind: "internal",
      to: "/extensions/app/pulse-app-id",
      intent: "open",
    });

    const user = userEvent.setup();

    render(<AllRipplesModal open onChange={mockOnChange} />, { wrapper: Wrapper });

    // Act
    await user.click(screen.getByRole("link", { name: "Open Pulse" }));

    // Assert
    expect(mockOnChange).toHaveBeenCalledWith(false);
    expect(mockNavigate).toHaveBeenCalledWith("/extensions/app/pulse-app-id");
  });

  it("links to the App Store explore URL on open-source instances", async () => {
    // Arrange
    useAppPromotionLink.mockReturnValue({
      kind: "external",
      href: "https://apps.saleor.io/apps/pulse",
      intent: "explore",
    });

    const user = userEvent.setup();

    render(<AllRipplesModal open onChange={mockOnChange} />, { wrapper: Wrapper });

    // Act
    const exploreLink = screen.getByRole("link", { name: "Explore Pulse" });

    await user.click(exploreLink);

    // Assert
    expect(exploreLink).toHaveAttribute("href", "https://apps.saleor.io/apps/pulse");
    expect(mockOnChange).toHaveBeenCalledWith(false);
  });
});
