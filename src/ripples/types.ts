import { type ReactElement } from "react";
import { type MessageDescriptor } from "react-intl";

export type RippleType = "feature" | "improvement" | "bugfix" | "newApp";

/**
 * Base properties shared by all action types
 */
interface RippleActionBase {
  label: MessageDescriptor;
  /**
   * If true, this action won't be shown in the global "What's New" modal.
   * Useful for actions that open the modal itself (would be redundant).
   */
  hideInModal?: boolean;
}

/**
 * Action with a click handler for in-app actions
 */
interface RippleActionWithOnClick extends RippleActionBase {
  onClick: () => void;
  href?: never;
}

/**
 * Action with an href for external links
 */
interface RippleActionWithHref extends RippleActionBase {
  href: string;
  onClick?: never;
}

/**
 * A ripple action must have either onClick or href, but not both
 */
export type RippleAction = RippleActionWithOnClick | RippleActionWithHref;

/**
 * Ripple body text: a message translated where it's shown, or an element built with
 * FormattedMessage for rich text. Plain strings aren't accepted, so every ripple is translatable.
 */
export type RippleRichText = MessageDescriptor | ReactElement;

export type Ripple = {
  /**
   * Type of change - used for badge display in the changelog
   */
  type: RippleType;
  /**
   * Release date of the change. Set it to the day the change ships: the contextual ripple shows only
   * to users who joined before this date. Also sorts the What's New list.
   */
  dateAdded: Date;
  content: {
    /**
     * Short header-like text for global view
     */
    oneLiner: MessageDescriptor;
    /**
     * In global changelog-like list. Use a message, or a node built with FormattedMessage for
     * rich text.
     */
    global: RippleRichText;
    /**
     * In contextual ripple like tooltip around the element. Use a message, or a node built with
     * FormattedMessage for rich text.
     */
    contextual: RippleRichText;
  };
  /**
   * After first mount, how long to show the contextual ripple (seconds). In global list it's permanent.
   */
  TTL_seconds: number;
  // A unique ID to reference Ripple when checking it's state in the storage
  ID: string;
  /**
   * Extra buttons rendered apart from the default "OK" button.
   * Each action must have either onClick (for in-app actions) or href (for external links).
   */
  actions?: RippleAction[];
  /**
   * Optional media shown in the global "What's New" list (e.g. a promo video).
   */
  media?: {
    kind: "video";
    src: string;
    poster?: string;
  };
};
