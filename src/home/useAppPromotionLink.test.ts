import { type InstalledAppsQuery } from "@dashboard/graphql";
import { renderHook } from "@testing-library/react";

import { mcpPromotion } from "./appPromotions";
import { useAppPromotionLink } from "./useAppPromotionLink";

jest.mock("@dashboard/config", () => ({
  ...jest.requireActual<Record<string, unknown>>("@dashboard/config"),
  IS_CLOUD_INSTANCE: true,
}));

const mockPermission = jest.fn<{ hasManagedAppsPermission: boolean }, []>();

jest.mock("@dashboard/hooks/useHasManagedAppsPermission", () => ({
  useHasManagedAppsPermission: () => mockPermission(),
}));

const mockInstalledApps = jest.fn<{ loading: boolean; data?: InstalledAppsQuery }, []>();

jest.mock("@dashboard/graphql", () => ({
  ...jest.requireActual<Record<string, unknown>>("@dashboard/graphql"),
  useInstalledAppsQuery: () => mockInstalledApps(),
}));

describe("Cloud promotion links", () => {
  it.each([false, true])("resolves the action with MANAGE_APPS set to %s", canManage => {
    // Arrange
    mockPermission.mockReturnValue({ hasManagedAppsPermission: canManage });
    mockInstalledApps.mockReturnValue({
      loading: false,
      data: {
        __typename: "Query",
        apps: {
          __typename: "AppCountableConnection",
          edges: [],
          totalCount: 0,
          pageInfo: {
            __typename: "PageInfo",
            hasNextPage: false,
            hasPreviousPage: false,
            startCursor: null,
            endCursor: null,
          },
        },
      },
    });

    // Act
    const { result } = renderHook(() => useAppPromotionLink(mcpPromotion));

    // Assert
    expect(result.current?.intent).toBe(canManage ? "install" : "explore");
  });
  it("withholds the action while the installed apps request is pending", () => {
    // Arrange
    mockPermission.mockReturnValue({ hasManagedAppsPermission: true });
    mockInstalledApps.mockReturnValue({ loading: true });

    // Act
    const { result } = renderHook(() => useAppPromotionLink(mcpPromotion));

    // Assert
    expect(result.current).toBeNull();
  });
});
