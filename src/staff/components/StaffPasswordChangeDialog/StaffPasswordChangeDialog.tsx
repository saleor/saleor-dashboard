import { ChangingPasswordWarning } from "@dashboard/auth/components/ChangingPasswordWarning";
import { useLastLoginMethod } from "@dashboard/auth/hooks/useLastLoginMethod";
import BackButton from "@dashboard/components/BackButton";
import { ConfirmButton } from "@dashboard/components/ConfirmButton/ConfirmButton";
import { DashboardModal } from "@dashboard/components/Modal";
import { type AccountErrorFragment, useChangeUserPasswordMutation } from "@dashboard/graphql";
import { useNotifier } from "@dashboard/hooks/useNotifier/useNotifier";
import { type DialogProps } from "@dashboard/types";
import getAccountErrorMessage from "@dashboard/utils/errors/account";
import commonErrorMessages from "@dashboard/utils/errors/common";
import { Box, Button, Input, Text } from "@saleor/macaw-ui-next";
import { type FormEvent, useState } from "react";
import { defineMessages, FormattedMessage, useIntl } from "react-intl";

const FORM_ID = "staff-password-change";

const messages = defineMessages({
  title: {
    id: "Br2rWy",
    defaultMessage: "Change password",
    description: "dialog header and own staff profile top nav button",
  },
  currentPassword: {
    id: "NIynnB",
    defaultMessage: "Current password",
  },
  newPassword: {
    id: "fTHhSB",
    defaultMessage: "New password",
  },
  confirmPassword: {
    id: "8HimVK",
    defaultMessage: "Confirm password",
  },
  passwordsDoNotMatch: {
    id: "XokhT2",
    defaultMessage: "Passwords don’t match",
    description: "change password dialog, confirm field error",
  },
  currentPasswordInvalid: {
    id: "ywK9kD",
    defaultMessage: "Current password is incorrect",
  },
  passwordChanged: {
    id: "h9aBq7",
    defaultMessage: "Password changed",
  },
  passwordChangeFailed: {
    id: "jg0Nck",
    defaultMessage: "Couldn’t change password",
    description: "toast title when changing own password fails",
  },
});

interface StaffPasswordChangeDialogProps extends DialogProps {
  onForgotPassword: () => void;
}

export const StaffPasswordChangeDialog = ({
  open,
  onClose,
  onForgotPassword,
}: StaffPasswordChangeDialogProps): React.ReactNode => {
  const intl = useIntl();
  const notify = useNotifier();
  const { hasUserLoggedViaExternalMethod } = useLastLoginMethod();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<AccountErrorFragment[]>([]);

  const resetForm = (): void => {
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setErrors([]);
  };

  const [changePassword, { status }] = useChangeUserPasswordMutation({
    onCompleted: data => {
      const mutationErrors = data.passwordChange?.errors ?? [];

      if (mutationErrors.length === 0) {
        notify({ status: "success", text: intl.formatMessage(messages.passwordChanged) });
        resetForm();
        onClose();

        return;
      }

      setErrors(mutationErrors);

      // Field errors render inline; anything else (e.g. password login disabled) needs a toast.
      const otherErrors = mutationErrors.filter(
        error => error.field !== "oldPassword" && error.field !== "newPassword",
      );

      if (otherErrors.length) {
        notify({
          status: "error",
          title: intl.formatMessage(messages.passwordChangeFailed),
          text:
            otherErrors
              .map(error => getAccountErrorMessage(error, intl) ?? error.message)
              .filter(Boolean)
              .join(", ") || intl.formatMessage(commonErrorMessages.unknownError),
        });
      }
    },
  });

  const isSubmitting = status === "loading";
  const passwordsMismatch = confirmPassword.length > 0 && newPassword !== confirmPassword;
  const canSubmit =
    oldPassword.length > 0 && newPassword.length > 0 && newPassword === confirmPassword;

  const fieldError = (field: "oldPassword" | "newPassword"): string | undefined => {
    const error = errors.find(error => error.field === field);

    if (!error) {
      return undefined;
    }

    if (field === "oldPassword") {
      return intl.formatMessage(messages.currentPasswordInvalid);
    }

    return getAccountErrorMessage(error, intl) ?? error.message ?? undefined;
  };
  const oldPasswordError = fieldError("oldPassword");
  const newPasswordError = fieldError("newPassword");

  const handleClose = (): void => {
    if (isSubmitting) {
      return;
    }

    resetForm();
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    if (!canSubmit || isSubmitting) {
      return;
    }

    setErrors([]);
    changePassword({ variables: { oldPassword, newPassword } });
  };

  const handleForgotPassword = (): void => {
    resetForm();
    onForgotPassword();
  };

  return (
    <DashboardModal onChange={handleClose} open={open}>
      <DashboardModal.Content size="sm">
        <DashboardModal.Header>
          <FormattedMessage {...messages.title} />
        </DashboardModal.Header>

        <DashboardModal.Body>
          <DashboardModal.Inset>
            <Box as="form" id={FORM_ID} display="grid" gap={4} onSubmit={handleSubmit}>
              {hasUserLoggedViaExternalMethod ? <ChangingPasswordWarning /> : null}
              <Input
                name="oldPassword"
                type="password"
                autoComplete="current-password"
                label={intl.formatMessage(messages.currentPassword)}
                autoFocus
                required
                disabled={isSubmitting}
                data-test-id="old-password"
                value={oldPassword}
                error={!!oldPasswordError}
                helperText={oldPasswordError}
                onChange={event => setOldPassword(event.target.value)}
              />
              <Input
                name="newPassword"
                type="password"
                autoComplete="new-password"
                label={intl.formatMessage(messages.newPassword)}
                required
                disabled={isSubmitting}
                data-test-id="new-password"
                value={newPassword}
                error={!!newPasswordError}
                helperText={newPasswordError}
                onChange={event => setNewPassword(event.target.value)}
              />
              <Input
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                label={intl.formatMessage(messages.confirmPassword)}
                required
                disabled={isSubmitting}
                data-test-id="confirm-password"
                value={confirmPassword}
                error={passwordsMismatch}
                helperText={
                  passwordsMismatch ? intl.formatMessage(messages.passwordsDoNotMatch) : undefined
                }
                onChange={event => setConfirmPassword(event.target.value)}
              />
              <Box display="flex" alignItems="center" gap={1}>
                <Text size={2} color="default2">
                  <FormattedMessage
                    id="tEOE/N"
                    defaultMessage="Don’t remember your current password?"
                  />
                </Text>
                <Button
                  type="button"
                  variant="tertiary"
                  size="small"
                  disabled={isSubmitting}
                  onClick={handleForgotPassword}
                  data-test-id="forgot-password"
                >
                  <FormattedMessage id="u/3eW3" defaultMessage="Send a reset link" />
                </Button>
              </Box>
            </Box>
          </DashboardModal.Inset>
        </DashboardModal.Body>

        <DashboardModal.Actions>
          <BackButton disabled={isSubmitting} onClick={handleClose} />
          <ConfirmButton
            data-test-id="submit"
            disabled={isSubmitting || !canSubmit}
            form={FORM_ID}
            transitionState={status}
            type="submit"
          >
            <FormattedMessage {...messages.title} />
          </ConfirmButton>
        </DashboardModal.Actions>
      </DashboardModal.Content>
    </DashboardModal>
  );
};
