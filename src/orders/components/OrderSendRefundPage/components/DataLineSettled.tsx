import { type IMoney } from "@dashboard/utils/intl";
import clsx from "clsx";
import { FormattedMessage } from "react-intl";

import { dataLineMessages } from "../messages";
import { DataLineMoney } from "./DataLineMoney";
import styles from "./DataLineSettled.module.css";

interface DataLineSettledProps {
  unsettledMoney: IMoney;
}

export const DataLineSettled = ({ unsettledMoney }: DataLineSettledProps) => {
  if (!unsettledMoney) {
    return null;
  }

  if (unsettledMoney.amount === 0) {
    return (
      <span className={clsx(styles.text, styles.settled)}>
        <FormattedMessage {...dataLineMessages.settled} />
      </span>
    );
  }

  return (
    <span className={clsx(styles.text, styles.unsettled)}>
      <FormattedMessage {...dataLineMessages.unsettled} />
      &nbsp;
      <DataLineMoney money={unsettledMoney} />
    </span>
  );
};
