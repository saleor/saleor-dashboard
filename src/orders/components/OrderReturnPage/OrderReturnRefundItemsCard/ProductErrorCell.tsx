import { TableCell } from "@dashboard/components/Table/Table";
import { ErrorExclamationCircleIcon } from "@dashboard/icons/ErrorExclamationCircle";
import { Popper } from "@material-ui/core";
import { Text } from "@saleor/macaw-ui-next";
import { useRef, useState } from "react";
import { defineMessages, useIntl } from "react-intl";

import styles from "./ProductErrorCell.module.css";

const messages = defineMessages({
  description: {
    id: "RlbhwF",
    defaultMessage: "This product is no longer in database so it can’t be replaced, nor returned",
    description: "product no longer exists error description",
  },
  title: {
    id: "p4zuQp",
    defaultMessage: "Product no longer exists",
    description: "product no longer exists error title",
  },
});

interface ProductErrorCellProps {
  hasVariant: boolean;
}

const ProductErrorCell = ({ hasVariant }: ProductErrorCellProps) => {
  const intl = useIntl();
  const popperAnchorRef = useRef<HTMLTableCellElement | null>(null);
  const [showErrorBox, setShowErrorBox] = useState<boolean>(false);

  if (hasVariant) {
    return <TableCell />;
  }

  return (
    <TableCell align="right" className={styles.container} ref={popperAnchorRef}>
      <div
        className={styles.titleContainer}
        onMouseEnter={() => setShowErrorBox(true)}
        onMouseLeave={() => setShowErrorBox(false)}
      >
        <Text className={styles.errorTextHighlighted}>{intl.formatMessage(messages.title)}</Text>
        <ErrorExclamationCircleIcon />
      </div>
      <Popper placement="bottom-end" open={showErrorBox} anchorEl={popperAnchorRef.current}>
        <div className={styles.errorBox}>
          <Text className={styles.errorText}>{intl.formatMessage(messages.description)}</Text>
        </div>
      </Popper>
    </TableCell>
  );
};

export default ProductErrorCell;
