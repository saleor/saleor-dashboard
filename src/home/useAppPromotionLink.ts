import { IS_CLOUD_INSTANCE } from "@dashboard/config";
import { findAlreadyInstalledApp } from "@dashboard/extensions/utils/findInstalledAppByIdentifier";
import { resolveInstalledAppHref } from "@dashboard/extensions/utils/resolveInstalledAppHref";
import { useInstalledAppsQuery } from "@dashboard/graphql";
import { useHasManagedAppsPermission } from "@dashboard/hooks/useHasManagedAppsPermission";
import { mapEdgesToItems } from "@dashboard/utils/maps";

import { type AppPromotion } from "./appPromotions";
import { type AppPromotionLink, getAppPromotionLink } from "./getAppPromotionLink";

export const useAppPromotionLink = (promotion: AppPromotion): AppPromotionLink | null => {
  const { hasManagedAppsPermission } = useHasManagedAppsPermission();
  const {
    data: installedAppsData,
    loading,
    error,
  } = useInstalledAppsQuery({
    variables: {
      first: 100,
    },
  });

  if (loading) {
    return null;
  }

  const installedApps = mapEdgesToItems(installedAppsData?.apps) ?? [];
  const installedApp = findAlreadyInstalledApp(installedApps, {
    manifestUrl: promotion.manifestUrl,
  });

  const installedAppUrl = installedApp ? resolveInstalledAppHref(installedApp) : null;
  const canInstall =
    IS_CLOUD_INSTANCE && hasManagedAppsPermission && !error && !!installedAppsData?.apps;

  return getAppPromotionLink(promotion, canInstall, { installedAppUrl });
};
