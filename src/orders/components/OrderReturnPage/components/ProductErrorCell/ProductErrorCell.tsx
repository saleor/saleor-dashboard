import { TableCell } from "@dashboard/components/Table/Table";
import { ErrorExclamationCircleIcon } from "@dashboard/icons/ErrorExclamationCircle";
import { Popper } from "@material-ui/core";
import { Text } from "@saleor/macaw-ui-next";
import { useRef, useState } from "react";
import { useIntl } from "react-intl";

import { productErrorCellMessages } from "./messages";
import styles from "./ProductErrorCell.module.css";

interface ProductErrorCellProps {
  hasVariant: boolean;
}

export const ProductErrorCell = ({ hasVariant }: ProductErrorCellProps) => {
  const intl = useIntl();
  const popperAnchorRef = useRef<HTMLTableCellElement | null>(null);
  const [showErrorBox, setShowErrorBox] = useState<boolean>(false);

  if (hasVariant) {
    return <TableCell />;
  }

  return (
    <TableCell align="right" className={styles.container} ref={popperAnchorRef}>
      <div
        data-test-id="product-error-message"
        className={styles.titleContainer}
        onMouseEnter={() => setShowErrorBox(true)}
        onMouseLeave={() => setShowErrorBox(false)}
      >
        <Text className={styles.errorTextHighlighted}>
          {intl.formatMessage(productErrorCellMessages.title)}
        </Text>
        <ErrorExclamationCircleIcon />
      </div>
      <Popper
        placement="bottom-end"
        data-test-id="product-error-popup"
        open={showErrorBox}
        anchorEl={popperAnchorRef.current}
      >
        <div className={styles.errorBox}>
          <Text className={styles.errorText}>
            {intl.formatMessage(productErrorCellMessages.description)}
          </Text>
        </div>
      </Popper>
    </TableCell>
  );
};
