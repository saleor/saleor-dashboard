// @ts-strict-ignore
import {
  TableCell,
  TableHead as BaseTableHead,
  type TableSectionProps as BaseTableHeadProps,
} from "@dashboard/components/Table/Table";
import TableRowLink from "@dashboard/components/TableRowLink/TableRowLink";
import { Box, Checkbox as MacawCheckbox, Text } from "@saleor/macaw-ui-next";
import clsx from "clsx";
import type * as React from "react";
import { FormattedMessage } from "react-intl";

import { type Node } from "../../types";
import Checkbox from "../Checkbox/Checkbox";
import styles from "./TableHead.module.css";

interface TableHeadProps extends BaseTableHeadProps {
  colSpan: number;
  disabled: boolean;
  dragRows?: boolean;
  selected?: number;
  items: Node[] | undefined;
  toolbar?: React.ReactNode | React.ReactNodeArray;
  toggleAll?: (items: Node[], selected: number) => void;
  /** Macaw checkbox + compact header type, matching collection product tables. */
  compact?: boolean;
  /** Keep column labels visible while rows are selected (bulk actions live elsewhere). */
  keepColumnHeaders?: boolean;
}

function getColSpan(colSpan: number, dragRows: boolean): number {
  if (dragRows) {
    return colSpan - 2;
  }

  return colSpan - 1;
}

const getSelectAllChecked = (
  items: Node[] | undefined,
  selected: number | undefined,
): boolean | "indeterminate" => {
  if (items && items.length > (selected ?? 0) && (selected ?? 0) > 0) {
    return "indeterminate";
  }

  return selected !== 0;
};

const TableHead = (props: TableHeadProps) => {
  const {
    children,
    colSpan,
    compact,
    disabled,
    dragRows,
    items,
    keepColumnHeaders,
    selected,
    toggleAll,
    toolbar,
    ...baseTableHeadProps
  } = props;
  const selectAllChecked = getSelectAllChecked(items, selected);

  return (
    <BaseTableHead {...baseTableHeadProps}>
      <TableRowLink>
        {dragRows && (items === undefined || items.length > 0) && (
          <TableCell className={styles.dragSpacer} aria-hidden data-test-id="drag-column-spacer">
            <span className={styles.dragSpacerFill} />
          </TableCell>
        )}
        {(items === undefined || items.length > 0) && (
          <TableCell
            padding={compact ? "none" : "checkbox"}
            className={clsx({
              [styles.dragRows]: dragRows && !compact,
              [styles.compactCheckbox]: compact,
            })}
          >
            {compact ? (
              <Box display="flex" alignItems="center" height="100%">
                <MacawCheckbox
                  data-test-id="select-all-checkbox"
                  checked={selectAllChecked}
                  disabled={disabled}
                  onCheckedChange={() => toggleAll(items, selected)}
                />
              </Box>
            ) : (
              <Checkbox
                data-test-id="select-all-checkbox"
                indeterminate={items && items.length > selected && selected > 0}
                checked={selected !== 0}
                disabled={disabled}
                onChange={() => toggleAll(items, selected)}
              />
            )}
          </TableCell>
        )}
        {selected && !keepColumnHeaders ? (
          <TableCell colSpan={getColSpan(colSpan, dragRows)}>
            <div className={styles.container}>
              <Text
                data-test-id="SelectedText"
                size={compact ? 2 : undefined}
                lineHeight={compact ? 2 : undefined}
              >
                <FormattedMessage
                  id="imYtnq"
                  defaultMessage="Selected {number, plural, one {# item} other {# items}}"
                  values={{
                    number: selected,
                  }}
                />
              </Text>
              <div className={styles.spacer} />
              {toolbar && (
                <div data-test-id="bulk-delete-button" className={styles.toolbar}>
                  {toolbar}
                </div>
              )}
            </div>
          </TableCell>
        ) : (
          children
        )}
      </TableRowLink>
    </BaseTableHead>
  );
};

TableHead.displayName = "TableHead";
export default TableHead;
