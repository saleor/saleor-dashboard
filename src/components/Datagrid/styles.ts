import { type Theme } from "@glideapps/glide-data-grid";
import { useTheme } from "@saleor/macaw-ui-next";
import { useMemo } from "react";

export const cellHeight = 40;
// Width for a single action button container (column picker, single row action)
export const singleActionWidth = cellHeight;
// Default width for the row action bar (can be overridden via Datagrid prop)
export const rowActionBarWidth = singleActionWidth;

export function useDatagridTheme(readonly?: boolean, hasHeaderClickable?: boolean) {
  const { themeValues } = useTheme();
  const datagridTheme = useMemo(
    (): Partial<Theme> => ({
      // Accent colors for checkboxes and selection highlighting
      // accentColor: used for checkbox fill when cell has focus
      // accentLight: background overlay for focused/selected cells
      accentColor: themeValues.colors.background.accent1,
      accentLight: themeValues.colors.background.default2, // Neutral gray for focus highlight
      accentFg: themeValues.colors.background.default1, // Checkmark color (contrasts with accentColor)
      bgCell: themeValues.colors.background.default1,
      bgHeader: themeValues.colors.background.default1,
      bgHeaderHasFocus: "transparent",
      bgHeaderHovered: "transparent",
      bgBubbleSelected: themeValues.colors.background.default1,
      borderColor: themeValues.colors.border.default1,
      fontFamily: "'Inter var', sans-serif",
      baseFontStyle: `${themeValues.fontWeight.regular} ${themeValues.fontSize[3]}`,
      headerFontStyle: `${themeValues.fontWeight.medium} ${themeValues.fontSize[2]}`,
      editorFontSize: themeValues.fontSize[3],
      textMedium: themeValues.colors.text.default1,
      textGroupHeader: themeValues.colors.text.default1,
      textBubble: themeValues.colors.background.default1,
      textDark: themeValues.colors.text.default1,
      textLight: themeValues.colors.text.default2,
      textHeader: themeValues.colors.text.default1,
      textHeaderSelected: themeValues.colors.text.default1,
      fgIconHeader: themeValues.colors.text.default1,
      cellHorizontalPadding: 8,
      cellVerticalPadding: 8,
      lineHeight: 20,
    }),
    [themeValues, hasHeaderClickable],
  );
  const readonlyDatagridTheme = useMemo(
    (): Partial<Theme> => ({
      ...datagridTheme,
      // In readonly mode, keep checkboxes visible but use muted colors
      accentColor: themeValues.colors.text.default2,
      accentLight: themeValues.colors.background.default2,
    }),
    [themeValues, datagridTheme],
  );

  return readonly ? readonlyDatagridTheme : datagridTheme;
}
