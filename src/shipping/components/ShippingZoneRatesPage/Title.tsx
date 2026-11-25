import { Box, Skeleton, Text } from "@saleor/macaw-ui-next";

interface ShippingMethodDetailsTitleProps {
  shippingZoneName?: string;
  rateName?: string | null;
  loading?: boolean;
}

export const ShippingMethodDetailsTitle = ({
  shippingZoneName,
  rateName,
  loading,
}: ShippingMethodDetailsTitleProps) => {
  const isHeaderLoading = loading && !rateName;

  if (isHeaderLoading) {
    return (
      <Box display="flex" alignItems="center" gap={1.5} minWidth={0}>
        <Skeleton __width="8em" data-test-id="shipping-method-zone-title-skeleton" />
        <Text size={6} color="default2">
          /
        </Text>
        <Skeleton __width="12em" data-test-id="shipping-method-details-title-skeleton" />
      </Box>
    );
  }

  if (!rateName) {
    return null;
  }

  return (
    <Box display="flex" alignItems="center" gap={1.5} minWidth={0}>
      {shippingZoneName && (
        <>
          <Box
            flexShrink="1"
            minWidth={0}
            overflow="hidden"
            textOverflow="ellipsis"
            whiteSpace="nowrap"
            title={shippingZoneName}
          >
            <Text size={6} color="default2">
              {shippingZoneName}
            </Text>
          </Box>
          <Text size={6} color="default2">
            /
          </Text>
        </>
      )}
      <Box
        flexShrink="0"
        minWidth={0}
        overflow="hidden"
        textOverflow="ellipsis"
        whiteSpace="nowrap"
        title={rateName}
      >
        <Text size={6}>{rateName}</Text>
      </Box>
    </Box>
  );
};
