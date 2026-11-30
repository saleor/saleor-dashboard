import { ClickableProductType } from "@dashboard/components/ProductType/ProductType";
import { rippleProductTypeInHeader } from "@dashboard/products/ripples/productTypeInHeader";
import { Ripple } from "@dashboard/ripples/components/Ripple";
import { Box, Skeleton } from "@saleor/macaw-ui-next";

interface ProductDetailsHeaderProduct {
  name: string;
  productType?: {
    id?: string;
    name?: string;
    slug?: string;
  } | null;
}

interface ProductDetailsTitleProps {
  product?: ProductDetailsHeaderProduct | null;
  loading?: boolean;
}

export const ProductDetailsTitle = ({ product, loading }: ProductDetailsTitleProps) => {
  const isHeaderLoading = loading && !product;

  if (isHeaderLoading) {
    return (
      <Box display="flex" alignItems="center" gap={3}>
        <Skeleton __width="12em" data-test-id="product-details-title-skeleton" />
        <Skeleton __width="6rem" data-test-id="product-details-product-type-skeleton" />
      </Box>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <Box display="flex" alignItems="center" gap={3}>
      <Box
        minWidth={0}
        overflow="hidden"
        textOverflow="ellipsis"
        whiteSpace="nowrap"
        title={product.name}
      >
        {product.name}
      </Box>
      {product.productType?.name && (
        <Box
          position="relative"
          display="flex"
          alignItems="center"
          __height="30px"
          paddingRight={5}
        >
          <ClickableProductType
            productType={{
              id: product.productType.id,
              name: product.productType.name,
              slug: product.productType.slug,
            }}
            size={3}
          />
          <Box
            position="absolute"
            __top="0"
            __right="0"
            __width="30px"
            __height="30px"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Ripple model={rippleProductTypeInHeader} />
          </Box>
        </Box>
      )}
    </Box>
  );
};
