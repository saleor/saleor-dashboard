import { mcpPromotion } from "@dashboard/home/appPromotions";
import { homeUrl } from "@dashboard/home/urls";
import { useAppPromotionLink } from "@dashboard/home/useAppPromotionLink";
import { RippleVideoAnnouncement } from "@dashboard/ripples/components/RippleVideoAnnouncement/RippleVideoAnnouncement";
import { type CornerRippleComponentProps } from "@dashboard/ripples/cornerRipples/selectActiveCornerRipple";
import { rippleActionMessages } from "@dashboard/ripples/messages";
import { useIntl } from "react-intl";
import { useRouteMatch } from "react-router";

export const McpVideoAnnouncement = ({ model }: CornerRippleComponentProps): JSX.Element | null => {
  const intl = useIntl();
  const link = useAppPromotionLink(mcpPromotion);

  const onHome = useRouteMatch(homeUrl());

  if (onHome || !model.media || !link) {
    return null;
  }

  return (
    <RippleVideoAnnouncement
      model={model}
      videoUrl={model.media.src}
      posterUrl={model.media.poster}
      dismissAriaLabel={intl.formatMessage({
        id: "WbgDjk",
        defaultMessage: "Dismiss MCP announcement",
      })}
      primaryAction={{
        href: link.kind === "internal" ? link.to : link.href,
        external: link.kind === "external",
        label: intl.formatMessage(mcpPromotion[link.intent]),
      }}
      secondaryAction={{
        href: mcpPromotion.docsUrl,
        external: true,
        label: intl.formatMessage(rippleActionMessages.seeDocs),
      }}
    />
  );
};
