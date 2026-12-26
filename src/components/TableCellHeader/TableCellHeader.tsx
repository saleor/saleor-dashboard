import { TableCell, type TableCellProps } from "@dashboard/components/Table/Table";
import clsx from "clsx";
import { ArrowDown } from "lucide-react";
import { forwardRef } from "react";

import styles from "./TableCellHeader.module.css";

export type TableCellHeaderArrowDirection = "asc" | "desc";
type TableCellHeaderArrowPosition = "left" | "right";
interface TableCellHeaderProps extends TableCellProps {
  arrowPosition?: TableCellHeaderArrowPosition;
  direction?: TableCellHeaderArrowDirection;
  textAlign?: "left" | "center" | "right";
  disabled?: boolean;
}

const TableCellHeader = forwardRef<HTMLTableCellElement, TableCellHeaderProps>((props, ref) => {
  const {
    arrowPosition,
    children,
    className,
    direction,
    textAlign,
    disabled = false,
    onClick,
    ...rest
  } = props;

  return (
    <TableCell
      {...rest}
      ref={ref}
      onClick={e => {
        if (disabled || !onClick) {
          e.preventDefault();
        } else {
          onClick(e);
        }
      }}
      className={clsx(styles.root, className, {
        [styles.disabled]: disabled,
        [styles.notSortable]: !onClick,
      })}
    >
      <div
        className={clsx(styles.labelContainer, {
          [styles.labelContainerActive]: !!direction && !!arrowPosition,
          [styles.labelContainerCenter]: textAlign === "center",
          [styles.labelContainerRight]: textAlign === "right",
        })}
      >
        {!!direction && arrowPosition === "left" && (
          <ArrowDown
            size={20}
            className={clsx(styles.arrow, styles.arrowLeft, {
              [styles.arrowUp]: direction === "asc",
            })}
          />
        )}
        <div className={styles.label}>{children}</div>
        {!!direction && arrowPosition === "right" && (
          <ArrowDown
            size={20}
            className={clsx(styles.arrow, {
              [styles.arrowUp]: direction === "asc",
            })}
          />
        )}
      </div>
    </TableCell>
  );
});

TableCellHeader.displayName = "TableCellHeader";
TableCellHeader.defaultProps = {
  arrowPosition: "left",
  textAlign: "left",
};
export default TableCellHeader;
