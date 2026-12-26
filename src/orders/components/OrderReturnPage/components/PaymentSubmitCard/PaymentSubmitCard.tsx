// @ts-strict-ignore
import { ButtonWithLoader } from "@dashboard/components/ButtonWithLoader/ButtonWithLoader";
import { DashboardCard } from "@dashboard/components/Card";
import {
  SimpleRadioGroupField,
  type SimpleRadioGroupFieldChoice,
} from "@dashboard/components/SimpleRadioGroupField";
import {
  type OrderDetailsFragment,
  type OrderErrorFragment,
  type OrderRefundDataQuery,
} from "@dashboard/graphql";
import { type ChangeEvent } from "@dashboard/hooks/useForm";
import { Checkbox, Divider, Text } from "@saleor/macaw-ui-next";
import type * as React from "react";
import { defineMessages, FormattedMessage, type IntlShape, useIntl } from "react-intl";

import {
  OrderRefundAmountCalculationMode,
  type OrderRefundFormData,
  OrderRefundType,
} from "../../../OrderRefundPage/form";
import { type OrderReturnFormData } from "../../form";
import styles from "./PaymentSubmitCard.module.css";
import {
  PaymentSubmitCardValues,
  type PaymentSubmitCardValuesProps,
} from "./PaymentSubmitCardValues";
import RefundAmountInput from "./RefundAmountInput";

const messages = defineMessages({
  refundButton: {
    id: "QkFeOa",
    defaultMessage: "Refund",
    description: "order refund amount button",
  },
  returnButton: {
    id: "bgO+7G",
    defaultMessage: "Return & Replace products",
    description: "order return amount button",
  },
});

interface PaymentSubmitCardProps {
  data: OrderRefundFormData | OrderReturnFormData;
  order: OrderRefundDataQuery["order"] | OrderDetailsFragment;
  disabled: boolean;
  loading: boolean;
  disableSubmitButton?: boolean;
  isReturn?: boolean;
  errors: OrderErrorFragment[];
  amountData: PaymentSubmitCardValuesProps;
  allowNoRefund?: boolean;
  onChange: (event: ChangeEvent) => void;
  onRefund: () => void;
}

const getAmountCalculationModeOptions = ({
  type,
  intl,
  allowNoRefund,
  disabled,
}: {
  type: OrderRefundType;
  intl: IntlShape;
  allowNoRefund: boolean;
  disabled: boolean;
}): SimpleRadioGroupFieldChoice[] => {
  const manualOption = {
    label: intl.formatMessage({
      id: "FOehC/",
      defaultMessage: "Manual Amount",
      description: "label",
    }),
    value: OrderRefundAmountCalculationMode.MANUAL,
    disabled: disabled,
  };

  const noRefundOption = {
    label: intl.formatMessage({
      id: "zzfj8H",
      defaultMessage: "No refund",
      description: "label",
    }),
    value: OrderRefundAmountCalculationMode.NONE,
    disabled: !allowNoRefund || disabled,
  };

  if (type === OrderRefundType.MISCELLANEOUS) {
    return [noRefundOption, manualOption];
  }

  return [
    noRefundOption,
    {
      label: intl.formatMessage({
        id: "JEIN47",
        defaultMessage: "Automatic Amount",
        description: "label",
      }),
      value: OrderRefundAmountCalculationMode.AUTOMATIC,
      disabled: disabled,
    },
    manualOption,
  ];
};

export const PaymentSubmitCard: React.FC<PaymentSubmitCardProps> = props => {
  const {
    data,
    order,
    disabled,
    loading,
    errors,
    onChange,
    onRefund,
    isReturn = false,
    amountData,
    disableSubmitButton,
    allowNoRefund = false,
  } = props;
  const intl = useIntl();
  const { type = OrderRefundType.PRODUCTS } = data as OrderRefundFormData;
  const amountCurrency = order?.total?.gross?.currency;
  const {
    authorizedAmount,
    maxRefund,
    previouslyRefunded,
    proposedRefundAmount,
    refundTotalAmount,
    selectedProductsValue,
    shipmentCost,
    replacedProductsValue,
  } = amountData;
  const isRefundAutomatic =
    type === OrderRefundType.PRODUCTS &&
    data.amountCalculationMode === OrderRefundAmountCalculationMode.AUTOMATIC;
  const selectedRefundAmount = isRefundAutomatic ? refundTotalAmount?.amount : Number(data.amount);
  const isAmountTooSmall = selectedRefundAmount && selectedRefundAmount <= 0;
  const isAmountTooBig = selectedRefundAmount > maxRefund?.amount;
  const parsedRefundTotalAmount = isAmountTooBig ? maxRefund : refundTotalAmount;
  const shouldRefundButtonBeDisabled = () => {
    if (isAmountTooSmall) {
      return true;
    }

    if (
      data.amountCalculationMode === OrderRefundAmountCalculationMode.MANUAL ||
      type === OrderRefundType.MISCELLANEOUS
    ) {
      if (isAmountTooBig) {
        return true;
      }
    }

    if (isReturn) {
      return disableSubmitButton;
    }

    return !selectedRefundAmount;
  };
  const disableRefundButton = shouldRefundButtonBeDisabled();

  const showRefundShipmentCheckbox =
    data.amountCalculationMode === OrderRefundAmountCalculationMode.AUTOMATIC &&
    type === OrderRefundType.PRODUCTS;

  return (
    <DashboardCard>
      <DashboardCard.Header>
        <DashboardCard.Title>
          {intl.formatMessage({
            id: "0oo+BT",
            defaultMessage: "Refunded Amount",
            description: "section header",
          })}
        </DashboardCard.Title>
      </DashboardCard.Header>
      <DashboardCard.Content className={styles.content}>
        <SimpleRadioGroupField
          choices={getAmountCalculationModeOptions({
            type,
            intl,
            allowNoRefund,
            disabled,
          })}
          disabled={disabled}
          name={"amountCalculationMode" as keyof FormData}
          value={data.amountCalculationMode}
          onChange={change => {
            onChange(change);
          }}
        />

        {showRefundShipmentCheckbox && (
          <>
            <Checkbox
              disabled={disabled}
              checked={data.refundShipmentCosts}
              name="refundShipmentCosts"
              onCheckedChange={(checked: boolean) =>
                onChange({ target: { name: "refundShipmentCosts", value: checked } })
              }
              marginTop={4}
              marginBottom={2}
            >
              <Text>
                <FormattedMessage
                  id="EP+jcU"
                  defaultMessage="Refund shipment costs"
                  description="checkbox"
                />
              </Text>
            </Checkbox>
            <Divider className={styles.hr} />
          </>
        )}

        {type === OrderRefundType.PRODUCTS && (
          <>
            {data.amountCalculationMode === OrderRefundAmountCalculationMode.NONE && (
              <PaymentSubmitCardValues
                authorizedAmount={authorizedAmount}
                previouslyRefunded={previouslyRefunded}
                maxRefund={maxRefund}
                shipmentCost={data.refundShipmentCosts && shipmentCost}
              />
            )}

            {data.amountCalculationMode === OrderRefundAmountCalculationMode.AUTOMATIC && (
              <PaymentSubmitCardValues
                authorizedAmount={authorizedAmount}
                previouslyRefunded={previouslyRefunded}
                maxRefund={maxRefund}
                selectedProductsValue={selectedProductsValue}
                refundTotalAmount={parsedRefundTotalAmount}
                shipmentCost={data.refundShipmentCosts && shipmentCost}
                replacedProductsValue={replacedProductsValue}
              />
            )}

            {data.amountCalculationMode === OrderRefundAmountCalculationMode.MANUAL && (
              <>
                <PaymentSubmitCardValues
                  authorizedAmount={authorizedAmount}
                  previouslyRefunded={previouslyRefunded}
                  maxRefund={maxRefund}
                  selectedProductsValue={selectedProductsValue}
                  proposedRefundAmount={proposedRefundAmount}
                  shipmentCost={data.refundShipmentCosts && shipmentCost}
                  replacedProductsValue={replacedProductsValue}
                />
                <RefundAmountInput
                  data={data as OrderRefundFormData}
                  maxRefund={maxRefund}
                  amountTooSmall={isAmountTooSmall}
                  amountTooBig={isAmountTooBig}
                  currencySymbol={amountCurrency}
                  disabled={disabled}
                  onChange={onChange}
                  errors={errors}
                />
              </>
            )}
          </>
        )}
        {type === OrderRefundType.MISCELLANEOUS && (
          <>
            <PaymentSubmitCardValues
              authorizedAmount={authorizedAmount}
              previouslyRefunded={previouslyRefunded}
              maxRefund={maxRefund}
            />
            {data.amountCalculationMode === OrderRefundAmountCalculationMode.MANUAL && (
              <RefundAmountInput
                data={data as OrderRefundFormData}
                maxRefund={maxRefund}
                amountTooSmall={isAmountTooSmall}
                amountTooBig={isAmountTooBig}
                currencySymbol={amountCurrency}
                disabled={disabled}
                onChange={onChange}
                errors={errors}
              />
            )}
          </>
        )}
        <ButtonWithLoader
          variant="primary"
          width="100%"
          onClick={onRefund}
          className={styles.refundButton}
          disabled={disableRefundButton || disabled}
          data-test-id="submit"
          transitionState={loading ? "loading" : "default"}
        >
          {!disableRefundButton && !isReturn ? (
            <FormattedMessage
              id="8F2D1H"
              defaultMessage="Refund {currency} {amount}"
              description="order refund amount, input button"
              values={{
                amount: isRefundAutomatic
                  ? parsedRefundTotalAmount.amount.toFixed(2)
                  : Number(selectedRefundAmount).toFixed(2),
                currency: amountCurrency,
              }}
            />
          ) : (
            intl.formatMessage(isReturn ? messages.returnButton : messages.refundButton)
          )}
        </ButtonWithLoader>
      </DashboardCard.Content>
    </DashboardCard>
  );
};
PaymentSubmitCard.displayName = "PaymentSubmitCard";
