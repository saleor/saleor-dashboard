import {
  ConfirmButton,
  type ConfirmButtonTransitionState,
} from "@dashboard/components/ConfirmButton/ConfirmButton";
import { buttonMessages } from "@dashboard/intl";
import { Button } from "@saleor/macaw-ui-next";
import { FormattedMessage } from "react-intl";

import styles from "./TranslationFieldsSave.module.css";

interface TranslationFieldsSaveProps {
  saveButtonState: ConfirmButtonTransitionState;
  saveDisabled?: boolean;
  onDiscard: () => void;
  onSave: () => void;
}

const TranslationFieldsSave = (props: TranslationFieldsSaveProps) => {
  const { saveButtonState, saveDisabled = false, onDiscard, onSave } = props;

  return (
    <div className={styles.root}>
      <ConfirmButton
        data-test-id="button-bar-confirm"
        className={styles.confirmButton}
        transitionState={saveButtonState}
        disabled={saveDisabled}
        onClick={onSave}
      >
        <FormattedMessage {...buttonMessages.save} />
      </ConfirmButton>
      <Button variant="secondary" onClick={onDiscard} type="submit">
        <FormattedMessage id="vTN5DZ" defaultMessage="Discard" description="button" />
      </Button>
    </div>
  );
};

TranslationFieldsSave.displayName = "TranslationFieldsSave";
export default TranslationFieldsSave;
