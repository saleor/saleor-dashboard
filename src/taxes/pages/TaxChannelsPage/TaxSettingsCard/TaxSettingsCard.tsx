import { DashboardCard } from "@dashboard/components/Card";
import ControlledCheckbox from "@dashboard/components/ControlledCheckbox";
import Grid from "@dashboard/components/Grid/Grid";
import { RadioSwitchField } from "@dashboard/components/RadioSwitchField/RadioSwitchField";
import { Select } from "@dashboard/components/Select/Select";
import { type TaxConfigurationUpdateInput } from "@dashboard/graphql";
import { type FormChange } from "@dashboard/hooks/useForm";
import { LegacyFlowWarning } from "@dashboard/taxes/components/LegacyFlowWarning";
import { taxesMessages } from "@dashboard/taxes/messages";
import { Divider, type Option, Text } from "@saleor/macaw-ui-next";
import { FormattedMessage, useIntl } from "react-intl";

import { type TaxConfigurationFormData } from "../TaxChannelsPage";
import styles from "./TaxSettingsCard.module.css";

interface TaxSettingsCardProps {
  values: TaxConfigurationFormData;
  strategyChoices: Option[];
  onChange: FormChange;
  strategyChoicesLoading: boolean;
}

const TaxSettingsCard = ({
  values,
  strategyChoices,
  onChange,
  strategyChoicesLoading,
}: TaxSettingsCardProps) => {
  const intl = useIntl();

  return (
    <DashboardCard>
      <DashboardCard.Header>
        <DashboardCard.Title>
          {intl.formatMessage(taxesMessages.defaultSettings)}
        </DashboardCard.Title>
      </DashboardCard.Header>
      <DashboardCard.Content>
        <Text className={styles.supportHeader}>
          <FormattedMessage {...taxesMessages.chargeTaxesHeader} />
        </Text>
        <div className={styles.taxStrategySection}>
          <ControlledCheckbox
            data-test-id="charge-taxes-for-this-channel-checkbox"
            checked={values.chargeTaxes}
            name={"chargeTaxes" as keyof TaxConfigurationUpdateInput}
            onChange={onChange}
            label={intl.formatMessage(taxesMessages.chargeTaxes)}
          />
          <div className={styles.singleSelectWrapper} data-test-id="app-flat-select">
            <Text size={2} color="default2">
              <FormattedMessage {...taxesMessages.taxStrategyHint} />
              {!strategyChoicesLoading && (
                <LegacyFlowWarning taxCalculationStrategy={values.taxCalculationStrategy} />
              )}
            </Text>
            <Select
              size="large"
              data-test-id="tax-calculation-strategy-select"
              options={strategyChoices}
              disabled={strategyChoicesLoading || !values.chargeTaxes}
              value={values.taxCalculationStrategy}
              name={"taxCalculationStrategy" as keyof TaxConfigurationUpdateInput}
              onChange={onChange}
            />
          </div>
        </div>
      </DashboardCard.Content>
      <Divider />
      <DashboardCard.Content data-test-id="entered-rendered-prices-section">
        <Grid variant="uniform">
          <div>
            <Text className={styles.supportHeader}>
              <FormattedMessage {...taxesMessages.enteredPrices} />
            </Text>
            <RadioSwitchField
              name="pricesEnteredWithTax"
              value={values.pricesEnteredWithTax}
              firstOptionLabel={<Text>{intl.formatMessage(taxesMessages.pricesWithTaxLabel)}</Text>}
              secondOptionLabel={
                <Text>{intl.formatMessage(taxesMessages.pricesWithoutTaxLabel)}</Text>
              }
              onChange={onChange}
            />
          </div>
          <div>
            <Text className={styles.supportHeader}>
              <FormattedMessage {...taxesMessages.renderedPrices} />
            </Text>
            <ControlledCheckbox
              label={intl.formatMessage(taxesMessages.showGrossHeader)}
              name={"displayGrossPrices" as keyof TaxConfigurationUpdateInput}
              checked={values.displayGrossPrices}
              onChange={onChange}
            />
          </div>
        </Grid>
      </DashboardCard.Content>
    </DashboardCard>
  );
};

export default TaxSettingsCard;
