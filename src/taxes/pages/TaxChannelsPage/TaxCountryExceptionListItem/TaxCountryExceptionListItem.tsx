// @ts-strict-ignore
import ControlledCheckbox from "@dashboard/components/ControlledCheckbox";
import { iconSize, iconStrokeWidthBySize } from "@dashboard/components/icons";
import { Select } from "@dashboard/components/Select/Select";
import { TableCell, TableRow } from "@dashboard/components/Table/Table";
import { type TaxConfigurationUpdateInput } from "@dashboard/graphql";
import { type FormChange } from "@dashboard/hooks/useForm";
import { LegacyFlowWarning } from "@dashboard/taxes/components/LegacyFlowWarning";
import { Box, Button, type Option } from "@saleor/macaw-ui-next";
import { Trash2 } from "lucide-react";

import { type TaxCountryConfiguration } from "../TaxChannelsPage";

interface TaxCountryExceptionListItemProps {
  country: TaxCountryConfiguration | undefined;
  onDelete: () => void;
  onChange: FormChange;
  strategyChoices: Option[];
  strategyChoicesLoading: boolean;
}

const TaxCountryExceptionListItem = ({
  country,
  onDelete,
  onChange,
  strategyChoices,
  strategyChoicesLoading,
}: TaxCountryExceptionListItemProps) => (
  <TableRow data-test-id="exception-country">
    <TableCell>{country.country.country}</TableCell>
    <TableCell>
      {!strategyChoicesLoading && (
        <LegacyFlowWarning taxCalculationStrategy={country.taxCalculationStrategy} />
      )}
      <Box display="flex" alignItems="center">
        <ControlledCheckbox
          checked={country.chargeTaxes}
          name={"chargeTaxes" as keyof TaxConfigurationUpdateInput}
          onChange={onChange}
        />
        <Box width="100%">
          <Select
            options={strategyChoices}
            disabled={!country.chargeTaxes || strategyChoicesLoading}
            value={country.taxCalculationStrategy}
            name={"taxCalculationStrategy" as keyof TaxConfigurationUpdateInput}
            onChange={onChange}
          />
        </Box>
      </Box>
    </TableCell>
    <TableCell align="center" data-test-id="display-gross-prices-checkbox">
      <ControlledCheckbox
        checked={country.displayGrossPrices}
        name={"displayGrossPrices" as keyof TaxConfigurationUpdateInput}
        onChange={onChange}
      />
    </TableCell>
    <TableCell align="right">
      <Button
        size="small"
        onClick={onDelete}
        variant="secondary"
        icon={<Trash2 size={iconSize.small} strokeWidth={iconStrokeWidthBySize.small} />}
      />
    </TableCell>
  </TableRow>
);

export default TaxCountryExceptionListItem;
