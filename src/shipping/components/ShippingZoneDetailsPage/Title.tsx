import { Box, Skeleton } from "@saleor/macaw-ui-next";

interface ShippingZoneDetailsTitleProps {
  name?: string | null;
  loading?: boolean;
}

export const ShippingZoneDetailsTitle = ({ name, loading }: ShippingZoneDetailsTitleProps) => {
  const isHeaderLoading = loading && !name;

  if (isHeaderLoading) {
    return (
      <Box display="flex" alignItems="center" gap={3}>
        <Skeleton __width="12em" data-test-id="shipping-zone-details-title-skeleton" />
      </Box>
    );
  }

  if (!name) {
    return null;
  }

  return (
    <Box display="flex" alignItems="center" gap={3}>
      <Box minWidth={0} overflow="hidden" textOverflow="ellipsis" whiteSpace="nowrap" title={name}>
        {name}
      </Box>
    </Box>
  );
};
