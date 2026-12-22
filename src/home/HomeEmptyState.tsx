import { ExternalLinkNext } from "@dashboard/components/ExternalLink/ExternalLink";
import Link from "@dashboard/components/Link";
import { HOMEPAGE_WIDGETS_DOCS_URL } from "@dashboard/links";
import { Box, Button, Skeleton, Text } from "@saleor/macaw-ui-next";
import { useEffect, useRef } from "react";
import { defineMessages, FormattedMessage, useIntl } from "react-intl";

import { mcpPromotion } from "./appPromotions";
import styles from "./HomeEmptyState.module.css";
import { mcpMedia } from "./ripples/saleorMcp";
import { useAppPromotionLink } from "./useAppPromotionLink";

const messages = defineMessages({
  eyebrow: {
    id: "LfriJX",
    defaultMessage: "Saleor MCP",
    description: "eyebrow label for MCP homepage promotion",
  },
  headline: {
    id: "xRoFBK",
    defaultMessage: "Connect your AI assistant to Saleor",
    description: "homepage empty state headline promoting MCP",
  },
  description: {
    id: "6jeRNt",
    defaultMessage:
      "Ask about orders and update products from Claude Code, Codex, or another MCP client.",
    description: "homepage empty state supporting copy for MCP",
  },
  videoLabel: {
    id: "w/OZzZ",
    defaultMessage: "Introduction to Saleor MCP",
    description: "accessible label for MCP promo video",
  },
  createOwnHomepage: {
    id: "NYG1NA",
    defaultMessage: "Create your own app homepage?",
    description: "secondary docs link below MCP homepage empty state",
  },
});

export const HomeEmptyState = (): React.ReactNode => {
  const intl = useIntl();
  const videoRef = useRef<HTMLVideoElement>(null);
  const mcpLink = useAppPromotionLink(mcpPromotion);

  // Native `autoPlay` is fine for soft promo; honor reduced-motion by keeping the poster.
  useEffect(function respectReducedMotionPreference() {
    const video = videoRef.current;

    if (!video || typeof window.matchMedia !== "function") {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.autoplay = false;
      video.pause();
    }
  }, []);

  return (
    <Box height="100%" padding={6}>
      <Box
        as="section"
        className={styles.root}
        borderRadius={4}
        borderColor="default1"
        borderWidth={1}
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        height="100%"
        padding={8}
        gap={8}
      >
        <Box className={styles.preview} __width="min(100%, 520px)">
          <Box className={styles.frame}>
            <video
              ref={videoRef}
              className={styles.video}
              controls
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={mcpMedia.poster}
              aria-label={intl.formatMessage(messages.videoLabel)}
            >
              <source src={mcpMedia.src} type="video/mp4" />
            </video>
          </Box>
        </Box>

        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          __textAlign="center"
          gap={2}
          __maxWidth="360px"
        >
          <Text size={2} color="default2" fontWeight="medium">
            <FormattedMessage {...messages.eyebrow} />
          </Text>
          <Text size={6} fontWeight="medium">
            <FormattedMessage {...messages.headline} />
          </Text>
          <Text size={3} color="default2">
            <FormattedMessage {...messages.description} />
          </Text>
          <Box className={styles.cta}>
            {mcpLink ? (
              <Link
                href={mcpLink.kind === "internal" ? mcpLink.to : mcpLink.href}
                inline={false}
                {...(mcpLink.kind === "external"
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <Button variant="primary" data-test-id="home-mcp-cta">
                  <FormattedMessage {...mcpPromotion[mcpLink.intent]} />
                </Button>
              </Link>
            ) : (
              <Skeleton __width="100px" __height="32px" />
            )}
          </Box>
        </Box>

        <ExternalLinkNext
          href={HOMEPAGE_WIDGETS_DOCS_URL}
          target="_blank"
          size={2}
          color="default2"
          fontWeight="medium"
          textDecoration={{ hover: "underline" }}
          data-test-id="home-create-own-homepage-link"
        >
          <FormattedMessage {...messages.createOwnHomepage} />
        </ExternalLinkNext>
      </Box>
    </Box>
  );
};
