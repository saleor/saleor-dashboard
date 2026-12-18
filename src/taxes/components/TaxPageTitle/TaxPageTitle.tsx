import HorizontalSpacer from "@dashboard/components/HorizontalSpacer/HorizontalSpacer";
import { sectionNames } from "@dashboard/intl";
import { Box } from "@saleor/macaw-ui-next";
import { FormattedMessage } from "react-intl";

const TaxPageTitle = () => (
  <Box display="flex">
    <FormattedMessage {...sectionNames.taxes} />
    <HorizontalSpacer />
  </Box>
);

export default TaxPageTitle;
