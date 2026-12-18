// @ts-strict-ignore
import {
  TopNav,
  TopNavDestinationIcon,
  topNavDestinationMessages,
} from "@dashboard/components/AppLayout/TopNav";
import { DashboardCard } from "@dashboard/components/Card";
import { type ConfirmButtonTransitionState } from "@dashboard/components/ConfirmButton/ConfirmButton";
import Form from "@dashboard/components/Form/Form";
import Grid from "@dashboard/components/Grid/Grid";
import { DetailPageLayout } from "@dashboard/components/Layouts/Detail";
import { ResponsiveTable } from "@dashboard/components/ResponsiveTable/ResponsiveTable";
import { Savebar } from "@dashboard/components/Savebar";
import { TableBody, TableCell, TableHead, TableRow } from "@dashboard/components/Table/Table";
import VerticalSpacer from "@dashboard/components/VerticalSpacer/VerticalSpacer";
import { configurationMenuUrl } from "@dashboard/configuration/urls";
import {
  type CountryCode,
  type CountryFragment,
  type TaxConfigurationFragment,
  type TaxConfigurationPerCountryFragment,
  type TaxConfigurationUpdateInput,
} from "@dashboard/graphql";
import useNavigator from "@dashboard/hooks/useNavigator";
import { TaxCountryDialog } from "@dashboard/taxes/components/TaxCountryDialog/TaxCountryDialog";
import TaxPageTitle from "@dashboard/taxes/components/TaxPageTitle/TaxPageTitle";
import { TaxTabs } from "@dashboard/taxes/components/TaxTabs/TaxTabs";
import { taxesMessages } from "@dashboard/taxes/messages";
import { rippleTaxConfigurationMetadata } from "@dashboard/taxes/ripples/taxConfigurationMetadata";
import { Box, Button, Skeleton } from "@saleor/macaw-ui-next";
import { FormattedMessage, useIntl } from "react-intl";

import { getSelectedTaxStrategy, getTaxAppId, getTaxCalculationStrategy } from "./helpers";
import { TaxChannelsMenu } from "./TaxChannelsMenu/TaxChannelsMenu";
import styles from "./TaxChannelsPage.module.css";
import TaxCountryExceptionListItem from "./TaxCountryExceptionListItem/TaxCountryExceptionListItem";
import TaxSettingsCard from "./TaxSettingsCard/TaxSettingsCard";
import { useTaxStrategyChoices } from "./useTaxStrategyChoices";

interface TaxChannelsPageProps {
  taxConfigurations: TaxConfigurationFragment[] | undefined;
  selectedConfigurationId: string;
  handleTabChange: (tab: string) => void;
  allCountries: CountryFragment[] | undefined;
  isDialogOpen: boolean;
  openDialog: (action?: string) => void;
  closeDialog: () => void;
  onSubmit: (input: TaxConfigurationUpdateInput) => void;
  savebarState: ConfirmButtonTransitionState;
  disabled: boolean;
  /** Passed only to users who can edit tax configuration metadata; hides the button otherwise. */
  onShowMetadata?: () => void;
}

export type TaxCountryConfiguration = Omit<
  TaxConfigurationPerCountryFragment,
  "taxCalculationStrategy"
> & {
  taxCalculationStrategy: string;
};

export interface TaxConfigurationFormData {
  chargeTaxes: boolean;
  taxCalculationStrategy: string;
  displayGrossPrices: boolean;
  pricesEnteredWithTax: boolean;
  updateCountriesConfiguration: TaxCountryConfiguration[];
  removeCountriesConfiguration: CountryCode[];
}

const TaxChannelsPage = (props: TaxChannelsPageProps) => {
  const {
    taxConfigurations,
    selectedConfigurationId,
    handleTabChange,
    allCountries,
    isDialogOpen,
    openDialog,
    closeDialog,
    onSubmit,
    savebarState,
    disabled,
    onShowMetadata,
  } = props;
  const intl = useIntl();
  const navigate = useNavigator();
  const { taxStrategyChoices, loading } = useTaxStrategyChoices();
  const currentTaxConfiguration = taxConfigurations?.find(
    taxConfigurations => taxConfigurations.id === selectedConfigurationId,
  );
  const initialForm: TaxConfigurationFormData = {
    chargeTaxes: currentTaxConfiguration?.chargeTaxes ?? false,
    taxCalculationStrategy: getSelectedTaxStrategy(currentTaxConfiguration),
    displayGrossPrices: currentTaxConfiguration?.displayGrossPrices ?? false,
    pricesEnteredWithTax: currentTaxConfiguration?.pricesEnteredWithTax ?? false,
    updateCountriesConfiguration:
      currentTaxConfiguration?.countries.map(country => ({
        ...country,
        taxCalculationStrategy: getSelectedTaxStrategy(country),
      })) ?? [],
    removeCountriesConfiguration: [],
  };
  const handleSubmit = (data: TaxConfigurationFormData) => {
    const { updateCountriesConfiguration, removeCountriesConfiguration } = data;
    const parsedUpdate: TaxConfigurationUpdateInput["updateCountriesConfiguration"] =
      updateCountriesConfiguration.map(config => ({
        countryCode: config.country.code as CountryCode,
        chargeTaxes: config.chargeTaxes,
        taxCalculationStrategy: getTaxCalculationStrategy(config.taxCalculationStrategy),
        displayGrossPrices: config.displayGrossPrices,
        taxAppId: getTaxAppId(config.taxCalculationStrategy),
      }));
    const parsedRemove: TaxConfigurationUpdateInput["removeCountriesConfiguration"] =
      removeCountriesConfiguration.filter(
        configId => !parsedUpdate.some(config => config.countryCode === configId),
      );

    onSubmit({
      chargeTaxes: data.chargeTaxes,
      taxCalculationStrategy: data.chargeTaxes
        ? getTaxCalculationStrategy(data.taxCalculationStrategy)
        : null,
      displayGrossPrices: data.displayGrossPrices,
      pricesEnteredWithTax: data.pricesEnteredWithTax,
      updateCountriesConfiguration: parsedUpdate,
      removeCountriesConfiguration: parsedRemove,
      taxAppId: getTaxAppId(data.taxCalculationStrategy),
    });
  };

  return (
    <Form initial={initialForm} onSubmit={handleSubmit} mergeData={false}>
      {({ data, change, submit, set, triggerChange }) => {
        const countryExceptions = data.updateCountriesConfiguration;
        const handleExceptionChange = (event, index) => {
          const { name, value } = event.target;
          const currentExceptions = [...data.updateCountriesConfiguration];
          const exceptionToChange = {
            ...data.updateCountriesConfiguration[index],
            [name]: value,
          };

          currentExceptions[index] = exceptionToChange;
          triggerChange();
          set({ updateCountriesConfiguration: currentExceptions });
        };
        const handleCountryChange = (country: CountryFragment) => {
          closeDialog();

          const input: TaxCountryConfiguration = {
            __typename: "TaxConfigurationPerCountry",
            country,
            chargeTaxes: data.chargeTaxes,
            displayGrossPrices: data.displayGrossPrices,
            taxCalculationStrategy: data.taxCalculationStrategy,
            taxAppId: getTaxAppId(data.taxCalculationStrategy),
          };
          const currentExceptions = data.updateCountriesConfiguration;

          triggerChange();
          set({
            updateCountriesConfiguration: [input, ...currentExceptions],
          });
        };

        return (
          <DetailPageLayout gridTemplateColumns={1}>
            <TopNav
              title={<TaxPageTitle />}
              href={configurationMenuUrl}
              hrefIcon={<TopNavDestinationIcon.configuration />}
              hrefTitle={intl.formatMessage(topNavDestinationMessages.configuration)}
            >
              {onShowMetadata && (
                <TopNav.MetadataButton
                  onClick={onShowMetadata}
                  disabled={disabled || !currentTaxConfiguration}
                  data-test-id="show-tax-configuration-metadata"
                  title={intl.formatMessage(taxesMessages.editTaxConfigurationMetadata)}
                  ripple={rippleTaxConfigurationMetadata}
                />
              )}
            </TopNav>
            <DetailPageLayout.Content>
              <Box padding={6}>
                <TaxTabs value="channels" onChange={handleTabChange} />
                <VerticalSpacer spacing={2} />
                <Grid variant="inverted">
                  <div>
                    <TaxChannelsMenu
                      configurations={taxConfigurations}
                      selectedConfigurationId={selectedConfigurationId}
                    />
                  </div>
                  <div>
                    <TaxSettingsCard
                      values={data}
                      strategyChoices={taxStrategyChoices}
                      onChange={change}
                      strategyChoicesLoading={loading}
                    />
                    <VerticalSpacer spacing={3} />
                    <DashboardCard>
                      <DashboardCard.Header>
                        <DashboardCard.Title>
                          {intl.formatMessage(taxesMessages.countryExceptions)}
                        </DashboardCard.Title>
                        <DashboardCard.Toolbar>
                          <Button
                            data-test-id="add-country-button"
                            variant="secondary"
                            onClick={() => openDialog("add-country")}
                          >
                            <FormattedMessage {...taxesMessages.addCountryLabel} />
                          </Button>
                        </DashboardCard.Toolbar>
                      </DashboardCard.Header>
                      {countryExceptions?.length === 0 ? (
                        <DashboardCard.Content>
                          <FormattedMessage {...taxesMessages.noExceptionsForChannel} />
                        </DashboardCard.Content>
                      ) : (
                        <ResponsiveTable>
                          <TableHead>
                            <TableRow>
                              <TableCell>
                                <FormattedMessage {...taxesMessages.countryNameHeader} />
                              </TableCell>
                              <TableCell className={styles.chargeTaxesColumn}>
                                <FormattedMessage {...taxesMessages.chargeTaxesHeader} />
                              </TableCell>
                              <TableCell align="center">
                                <FormattedMessage {...taxesMessages.showGrossHeader} />
                              </TableCell>
                              <TableCell />
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {countryExceptions?.map((country, countryIndex) => (
                              <TaxCountryExceptionListItem
                                strategyChoices={taxStrategyChoices}
                                country={country}
                                key={country.country.code}
                                strategyChoicesLoading={loading}
                                onDelete={() => {
                                  const currentRemovals = data.removeCountriesConfiguration;
                                  const currentExceptions = [...data.updateCountriesConfiguration];

                                  set({
                                    removeCountriesConfiguration: [
                                      ...currentRemovals,
                                      country.country.code as CountryCode,
                                    ],
                                    updateCountriesConfiguration: currentExceptions.filter(
                                      exception => exception.country.code !== country.country.code,
                                    ),
                                  });
                                  triggerChange();
                                }}
                                onChange={event => handleExceptionChange(event, countryIndex)}
                              />
                            )) ?? (
                              <TableRow>
                                <TableCell colSpan={4}>
                                  <Skeleton />
                                </TableCell>
                              </TableRow>
                            )}
                          </TableBody>
                        </ResponsiveTable>
                      )}
                    </DashboardCard>
                  </div>
                </Grid>

                {allCountries && (
                  <TaxCountryDialog
                    open={isDialogOpen}
                    countries={allCountries
                      .filter(
                        ({ code }) =>
                          !countryExceptions?.some(({ country }) => country.code === code),
                      )
                      .map(country => ({ checked: false, ...country }))}
                    onConfirm={handleCountryChange}
                    onClose={closeDialog}
                  />
                )}
              </Box>
            </DetailPageLayout.Content>
            <Savebar>
              <Savebar.Spacer />
              <Savebar.CancelButton onClick={() => navigate(configurationMenuUrl)} />
              <Savebar.ConfirmButton
                transitionState={savebarState}
                onClick={submit}
                disabled={disabled}
              />
            </Savebar>
          </DetailPageLayout>
        );
      }}
    </Form>
  );
};

export default TaxChannelsPage;
