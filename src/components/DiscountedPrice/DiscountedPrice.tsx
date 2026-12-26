import { type IMoney } from "@dashboard/utils/intl";
import { Text } from "@saleor/macaw-ui-next";

import Money from "../Money";
import styles from "./DiscountedPrice.module.css";

interface DiscountedPriceProps {
  regularPrice: IMoney;
  discountedPrice: IMoney;
}

const DiscountedPrice = ({ regularPrice, discountedPrice }: DiscountedPriceProps) => {
  return (
    <>
      <Text className={styles.strike}>
        <Money money={regularPrice} />
      </Text>
      <Money money={discountedPrice} />
    </>
  );
};

export default DiscountedPrice;
