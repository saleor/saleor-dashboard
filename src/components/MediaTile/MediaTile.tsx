import { IconButton } from "@dashboard/components/IconButton/IconButton";
import { iconSize, iconStrokeWidthBySize } from "@dashboard/components/icons";
import { MediaWithFallback } from "@dashboard/components/MediaWithFallback/MediaWithFallback";
import { parseOembedData } from "@dashboard/products/utils/parseOembedData";
import { Checkbox } from "@saleor/macaw-ui-next";
import clsx from "clsx";
import { Pencil, Trash2 } from "lucide-react";
import type * as React from "react";

import { SaleorThrobber } from "../Throbber/SaleorThrobber";
import styles from "./MediaTile.module.css";

interface MediaTileBaseProps {
  media: {
    alt: string | null;
    url: string;
    type?: string;
    oembedData?: string;
  };
  disableOverlay?: boolean;
  loading?: boolean;
  selected?: boolean;
  onSelectionChange?: (selected: boolean) => void;
  placeholderSrc?: string | null;
  onPlaceholderUnused?: () => void;
  onDelete?: () => void;
  onEdit?: (event: React.ChangeEvent<any>) => void;
}

type MediaTileProps = MediaTileBaseProps &
  (
    | {
        onEdit?: React.MouseEventHandler<HTMLButtonElement>;
        editHref?: never;
      }
    | {
        onEdit?: never;
        editHref?: string;
      }
  );

const MediaTile = (props: MediaTileProps) => {
  const {
    loading,
    onDelete,
    onEdit,
    editHref,
    media,
    disableOverlay = false,
    placeholderSrc,
    onPlaceholderUnused,
    selected = false,
    onSelectionChange,
  } = props;
  const mediaUrl = parseOembedData(media.oembedData).thumbnail_url || media.url;

  return (
    <div
      className={clsx(styles.mediaContainer, {
        [styles.mediaContainerSelected]: selected,
      })}
      data-test-id="product-image"
      data-test-selected={selected ? "true" : "false"}
    >
      {(onSelectionChange || onEdit || editHref || onDelete) && !loading ? (
        <div className={styles.tileControls}>
          {onSelectionChange ? (
            <div
              className={clsx(styles.selectionCheckbox, {
                [styles.selectionCheckboxVisible]: selected,
              })}
              onClick={event => event.stopPropagation()}
              onMouseDown={event => event.stopPropagation()}
              data-test-id="product-media-select"
            >
              <Checkbox
                checked={selected}
                onCheckedChange={checked => onSelectionChange(checked === true)}
                tabIndex={-1}
              />
            </div>
          ) : null}
          {!disableOverlay && (onEdit || editHref || onDelete) ? (
            <div className={styles.mediaOverlayToolbar}>
              {(onEdit || editHref) && (
                <IconButton
                  href={editHref}
                  hoverOutline={false}
                  variant="secondary"
                  className={styles.controlButton}
                  onClick={onEdit}
                >
                  <Pencil size={iconSize.small} strokeWidth={iconStrokeWidthBySize.small} />
                </IconButton>
              )}
              {onDelete && (
                <IconButton
                  variant="secondary"
                  hoverOutline={false}
                  className={styles.controlButton}
                  onClick={onDelete}
                >
                  <Trash2 size={iconSize.small} strokeWidth={iconStrokeWidthBySize.small} />
                </IconButton>
              )}
            </div>
          ) : null}
        </div>
      ) : null}
      <div
        className={clsx(styles.mediaOverlay, {
          [styles.mediaOverlayLoading]: loading,
          [styles.disableOverlay]: disableOverlay,
        })}
      >
        {loading ? <SaleorThrobber size={32} data-test-id="media-tile-loading" /> : null}
      </div>
      <MediaWithFallback
        key={mediaUrl}
        className={styles.media}
        src={mediaUrl}
        alt={media.alt}
        placeholderSrc={placeholderSrc}
        onPlaceholderUnused={onPlaceholderUnused}
      />
    </div>
  );
};

MediaTile.displayName = "MediaTile";
export default MediaTile;
