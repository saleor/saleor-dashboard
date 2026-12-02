import { isValidElement, type ReactElement } from "react";
import { type IntlShape, type MessageDescriptor } from "react-intl";

import { type RippleRichText } from "./types";

const isRichTextElement = (value: RippleRichText): value is ReactElement => isValidElement(value);

/**
 * Translates ripple text. Rich text elements are already built with FormattedMessage, so they are
 * returned unchanged.
 */
export function formatRippleText(intl: IntlShape, value: MessageDescriptor): string;
export function formatRippleText(intl: IntlShape, value: RippleRichText): string | ReactElement;
export function formatRippleText(intl: IntlShape, value: RippleRichText): string | ReactElement {
  return isRichTextElement(value) ? value : intl.formatMessage(value);
}
