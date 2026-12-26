import Money from "@dashboard/components/Money";
import { TableCell, TableRow } from "@dashboard/components/Table/Table";
import { type TransactionEventFragment, TransactionEventTypeEnum } from "@dashboard/graphql";
import { type TransactionFakeEvent } from "@dashboard/orders/types";
import { Text } from "@saleor/macaw-ui-next";
import clsx from "clsx";

import { mapTransactionEvent } from "../../../utils";
import { EventAvatar } from "./EventAvatar";
import styles from "./EventItem.module.css";
import { EventStatus } from "./EventStatus";
import { EventTime } from "./EventTime";
import { EventType } from "./EventType";
import { PspReference } from "./PspReference";

interface EventItemProps {
  event: TransactionEventFragment | TransactionFakeEvent;
  onHover: (pspReference: string | null) => void;
  hoveredPspReference: string | null;
}

const eventsWithoutAmount = new Set([
  TransactionEventTypeEnum.CANCEL_SUCCESS,
  TransactionEventTypeEnum.CANCEL_REQUEST,
  TransactionEventTypeEnum.CANCEL_FAILURE,
]);

const shouldShowAmount = (event: TransactionEventFragment | TransactionFakeEvent) => {
  if (!event || !event.amount?.currency) {
    return false;
  }

  if (
    event.__typename === "TransactionEvent" &&
    event.type &&
    eventsWithoutAmount.has(event.type)
  ) {
    return false;
  }

  return true;
};

export const EventItem = ({ event, onHover, hoveredPspReference }: EventItemProps) => {
  const { type, status } = mapTransactionEvent(event);
  const isHovered = event.pspReference && event.pspReference === hoveredPspReference;
  const createdBy = event.__typename === "TransactionEvent" ? event.createdBy : null;

  return (
    <TableRow
      onMouseOver={() => onHover(event.pspReference)}
      className={clsx(styles.row, isHovered && styles.linkedHighlight)}
      data-ishovered={isHovered}
    >
      <TableCell className={styles.colAvatar}>
        <EventAvatar createdBy={createdBy} />
      </TableCell>
      <TableCell className={styles.colStatus}>
        <EventStatus status={status} />
      </TableCell>
      <TableCell>
        <EventType type={type} message={event.message} />
      </TableCell>
      <TableCell className={styles.colPspReference}>
        {event.pspReference && (
          <PspReference reference={event.pspReference} url={event.externalUrl} />
        )}
      </TableCell>
      <TableCell className={styles.colAmount}>
        {shouldShowAmount(event) ? (
          <Text size={2}>
            <Money money={event.amount} />
          </Text>
        ) : (
          <Text size={2} color="default2">
            —
          </Text>
        )}
      </TableCell>
      <TableCell className={styles.colDate}>
        <EventTime date={event.createdAt} />
      </TableCell>
    </TableRow>
  );
};
