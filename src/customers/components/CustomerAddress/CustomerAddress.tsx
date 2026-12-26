// @ts-strict-ignore
import AddressFormatter from "@dashboard/components/AddressFormatter/AddressFormatter";
import { DashboardCard } from "@dashboard/components/Card";
import CardMenu from "@dashboard/components/CardMenu/CardMenu";
import { type AddressFragment, AddressTypeEnum } from "@dashboard/graphql";
import { Skeleton } from "@saleor/macaw-ui-next";
import { defineMessages, useIntl } from "react-intl";

import styles from "./CustomerAddress.module.css";

interface CustomerAddressProps {
  address: AddressFragment;
  disabled: boolean;
  /**
   * When false, the per-card actions menu (set-default / edit / delete) is
   * hidden because all underlying address mutations require MANAGE_USERS.
   */
  canEdit?: boolean;
  isDefaultBillingAddress: boolean;
  isDefaultShippingAddress: boolean;
  addressNumber: number;
  onEdit: () => void;
  onRemove: () => void;
  onSetAsDefault: (type: AddressTypeEnum) => void;
}

const messages = defineMessages({
  defaultAddress: {
    id: "hMRP6J",
    defaultMessage: "Default Address",
  },
  defaultBillingAddress: {
    id: "VyzsWZ",
    defaultMessage: "Default Billing Address",
  },
  defaultShippingAddress: {
    id: "nLML8Y",
    defaultMessage: "Default Shipping Address",
  },
  deleteAddress: {
    id: "puikeb",
    defaultMessage: "Delete Address",
    description: "button",
  },
  editAddress: {
    id: "w+8BfK",
    defaultMessage: "Edit Address",
    description: "button",
  },
  setDefaultBilling: {
    id: "hLOEeb",
    defaultMessage: "Set as default billing address",
    description: "button",
  },
  setDefaultShipping: {
    id: "+7OsyM",
    defaultMessage: "Set as default shipping address",
    description: "button",
  },
});
const CustomerAddress = (props: CustomerAddressProps) => {
  const {
    address,
    disabled,
    canEdit = true,
    isDefaultBillingAddress,
    isDefaultShippingAddress,
    onEdit,
    onRemove,
    onSetAsDefault,
  } = props;

  const intl = useIntl();

  return (
    <DashboardCard data-test-id="address-card" className={styles.card}>
      <DashboardCard.Header>
        <DashboardCard.Title data-test-id="address-type-title">
          {address ? (
            <>
              {isDefaultBillingAddress && isDefaultShippingAddress
                ? intl.formatMessage(messages.defaultAddress)
                : isDefaultShippingAddress
                  ? intl.formatMessage(messages.defaultShippingAddress)
                  : isDefaultBillingAddress
                    ? intl.formatMessage(messages.defaultBillingAddress)
                    : null}
            </>
          ) : (
            <Skeleton />
          )}
        </DashboardCard.Title>
        {canEdit && (
          <DashboardCard.Toolbar>
            <CardMenu
              disabled={disabled}
              menuItems={[
                {
                  label: intl.formatMessage(messages.setDefaultShipping),
                  onSelect: () => onSetAsDefault(AddressTypeEnum.SHIPPING),
                  testId: "set-default-shipping-address",
                },
                {
                  label: intl.formatMessage(messages.setDefaultBilling),
                  onSelect: () => onSetAsDefault(AddressTypeEnum.BILLING),
                  testId: "set-default-billing-address",
                },
                {
                  label: intl.formatMessage(messages.editAddress),
                  onSelect: () => onEdit(),
                  testId: "edit-address",
                },
                {
                  label: intl.formatMessage(messages.deleteAddress),
                  onSelect: () => onRemove(),
                  testId: "delete-address",
                },
              ]}
            />
          </DashboardCard.Toolbar>
        )}
      </DashboardCard.Header>
      <DashboardCard.Content>
        <AddressFormatter address={address} />
      </DashboardCard.Content>
    </DashboardCard>
  );
};

CustomerAddress.displayName = "CustomerAddress";
export default CustomerAddress;
