import { findPriceSeparator } from "@dashboard/components/PriceField/utils";
import { type FormChange } from "@dashboard/hooks/useForm";
import { Input, Text } from "@saleor/macaw-ui-next";
import { type KeyboardEvent } from "react";

import styles from "./TaxInput.module.css";

interface TaxInputProps {
  placeholder?: string;
  value: string | undefined;
  change: FormChange;
}

const TaxInput = ({ placeholder, value, change }: TaxInputProps) => {
  const handleChange: FormChange = e => {
    let value = e.target.value;
    const splitCharacter = findPriceSeparator(value);
    const [integerPart, decimalPart] = value.split(splitCharacter);

    if (decimalPart?.length > 3) {
      const shortenedDecimalPart = decimalPart.slice(0, 3);

      value = `${integerPart}${splitCharacter}${shortenedDecimalPart}`;
    }

    change({
      target: {
        name: e.target.name,
        value,
      },
    });
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    switch (event.key.toLowerCase()) {
      case "e":
      case "-": {
        event.preventDefault();
        break;
      }
    }
  };

  return (
    <Input
      data-test-id="tax-input"
      type="number"
      className={styles.input}
      placeholder={placeholder}
      value={value}
      min={0}
      max={100}
      step={0.001}
      endAdornment={
        <Text size={2} color="default2" marginRight={2}>
          %
        </Text>
      }
      onChange={handleChange}
      onKeyDown={handleKeyDown}
    />
  );
};

export default TaxInput;
