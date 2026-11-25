import { Box, Skeleton } from "@saleor/macaw-ui-next";

interface ProductTypeDetailsHeaderProductType {
  name: string;
}

interface ProductTypeDetailsTitleProps {
  productType?: ProductTypeDetailsHeaderProductType | null;
  loading?: boolean;
}

export const ProductTypeDetailsTitle = ({ productType, loading }: ProductTypeDetailsTitleProps) => {
  const isHeaderLoading = loading && !productType;

  if (isHeaderLoading) {
    return (
      <Box display="flex" alignItems="center" gap={3}>
        <Skeleton __width="12em" data-test-id="product-type-details-title-skeleton" />
      </Box>
    );
  }

  if (!productType) {
    return null;
  }

  return (
    <Box display="flex" alignItems="center" gap={3}>
      <Box
        minWidth={0}
        overflow="hidden"
        textOverflow="ellipsis"
        whiteSpace="nowrap"
        title={productType.name}
      >
        {productType.name}
      </Box>
    </Box>
  );
};
