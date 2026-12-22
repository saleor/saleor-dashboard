import { IS_CLOUD_INSTANCE } from "@dashboard/config";
import { findAlreadyInstalledApp } from "@dashboard/extensions/utils/findInstalledAppByIdentifier";
import { resolveInstalledAppHref } from "@dashboard/extensions/utils/resolveInstalledAppHref";
import { useInstalledAppsQuery } from "@dashboard/graphql";
import { mapEdgesToItems } from "@dashboard/utils/maps";

import { type AppPromotion } from "./appPromotions";
import { type AppPromotionLink, getAppPromotionLink } from "./getAppPromotionLink";

export const useAppPromotionLink = (
  promotion: AppPromotion,
): AppPromotionLink & { loading: boolean } => {
  const { data: installedAppsData, loading } = useInstalledAppsQuery({
    variables: {
      first: 100,
    },
  });
  const installedApps = mapEdgesToItems(installedAppsData?.apps) ?? [];
  const installedApp = findAlreadyInstalledApp(installedApps, {
    manifestUrl: promotion.manifestUrl,
  });

  if (installedApp) {
    const installedAppUrl = resolveInstalledAppHref({
      id: installedApp.id,
      type: installedApp.type,
      isActive: installedApp.isActive,
      appUrl: installedApp.appUrl,
    });

    return {
      ...getAppPromotionLink(promotion, IS_CLOUD_INSTANCE, { installedAppUrl }),
      loading,
    };
  }

  return {
    ...getAppPromotionLink(promotion, IS_CLOUD_INSTANCE),
    loading,
  };
};
