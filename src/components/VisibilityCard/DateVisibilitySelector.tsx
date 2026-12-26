import closeIcon from "@assets/images/close-thin.svg";
import { Text } from "@saleor/macaw-ui-next";
import type * as React from "react";
import { useState } from "react";
import { useIntl } from "react-intl";

import FormSpacer from "../FormSpacer";
import styles from "./DateVisibilitySelector.module.css";

const CLOSE_ICON_SIZE = 14;

interface Props {
  buttonText: string;
  children: React.ReactNode;
  onInputClose: () => void;
}

const DateVisibilitySelector = ({ buttonText, children, onInputClose }: Props) => {
  const intl = useIntl();

  const [showInput, setShowInput] = useState<boolean>(false);
  const handleCloseIconClick = () => {
    setShowInput(false);
    onInputClose();
  };

  if (!showInput) {
    return (
      <Text className={styles.buttonText} onClick={() => setShowInput(true)}>
        {buttonText}
      </Text>
    );
  }

  return (
    <>
      <div className={styles.container}>
        {children}
        <div className={styles.icon} onClick={handleCloseIconClick}>
          <img
            src={closeIcon}
            alt={intl.formatMessage({
              id: "7bfLJQ",
              defaultMessage: "close icon",
            })}
            width={CLOSE_ICON_SIZE}
            height={CLOSE_ICON_SIZE}
          />
        </div>
      </div>
      <FormSpacer />
    </>
  );
};

export default DateVisibilitySelector;
