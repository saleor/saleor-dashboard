// @ts-strict-ignore
import { DashboardCard } from "@dashboard/components/Card";
import { MediaWithFallback } from "@dashboard/components/MediaWithFallback/MediaWithFallback";
import { parseOembedData } from "@dashboard/products/utils/parseOembedData";
import { Box, Skeleton } from "@saleor/macaw-ui-next";
import clsx from "clsx";
import { defineMessages, useIntl } from "react-intl";

import styles from "./ProductMediaNavigation.module.css";

const skeletonThumbnailCount = 4;

const messages = defineMessages({
  allMedia: {
    id: "XUU9sU",
    defaultMessage: "All Media",
    description: "section header",
  },
});

interface ProductMediaNavigationProps {
  disabled: boolean;
  media?: Array<{
    id: string;
    url: string;
    alt?: string;
    type?: string;
    oembedData?: string;
  }>;
  highlighted?: string;
  onRowClick: (id: string) => () => void;
}

const ProductMediaNavigation = (props: ProductMediaNavigationProps) => {
  const { highlighted, media, onRowClick } = props;
  const intl = useIntl();

  return (
    <DashboardCard className={styles.card}>
      <DashboardCard.Header>
        <DashboardCard.Title>{intl.formatMessage(messages.allMedia)}</DashboardCard.Title>
      </DashboardCard.Header>
      <DashboardCard.Content>
        {!media ? (
          <div className={styles.root} data-test-id="product-media-navigation-skeleton">
            {Array.from({ length: skeletonThumbnailCount }, (_, index) => (
              <Box
                key={index}
                className={clsx(styles.imageContainer, styles.skeletonImageContainer)}
              >
                <Skeleton __width="100%" __height="100%" borderRadius={2} />
              </Box>
            ))}
          </div>
        ) : (
          <div className={styles.root}>
            {media.map(mediaObj => {
              const mediaUrl = parseOembedData(mediaObj.oembedData).thumbnail_url || mediaObj.url;

              return (
                <div
                  className={clsx({
                    [styles.imageContainer]: true,
                    [styles.highlightedImageContainer]: mediaObj.id === highlighted,
                  })}
                  onClick={onRowClick(mediaObj.id)}
                  key={mediaObj.id}
                >
                  <MediaWithFallback
                    key={mediaUrl}
                    className={styles.image}
                    src={mediaUrl}
                    alt={mediaObj.alt}
                  />
                </div>
              );
            })}
          </div>
        )}
      </DashboardCard.Content>
    </DashboardCard>
  );
};

ProductMediaNavigation.displayName = "ProductMediaNavigation";
export default ProductMediaNavigation;
