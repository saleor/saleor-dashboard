import DiscountedPrice from "@dashboard/components/DiscountedPrice/DiscountedPrice";
import Money from "@dashboard/components/Money";
import { type OrderSearchVariant } from "@dashboard/searches/mapSearchOrderVariantsForAdd";
import { Box, Text } from "@saleor/macaw-ui-next";

interface OrderPriceLabelProps {
  pricing: OrderSearchVariant["pricing"];
}

const OrderPriceLabel = ({ pricing }: OrderPriceLabelProps) => {
  if (!pricing?.priceUndiscounted) {
    return null;
  }

  if (pricing.onSale && pricing.price) {
    return (
      <Box display="flex" flexDirection="column" alignItems="flex-end" justifyContent="flex-end">
        <DiscountedPrice
          discountedPrice={pricing.price.gross}
          regularPrice={pricing.priceUndiscounted.gross}
        />
      </Box>
    );
  }

  return (
    <Text>
      <Money money={pricing.priceUndiscounted.gross} />
    </Text>
  );
};

export default OrderPriceLabel;
