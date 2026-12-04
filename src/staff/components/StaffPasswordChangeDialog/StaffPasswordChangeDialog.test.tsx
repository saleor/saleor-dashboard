import "@testing-library/jest-dom/extend-expect";

import { AccountErrorCode, type ChangeUserPasswordMutation } from "@dashboard/graphql";
import { ThemeProvider } from "@saleor/macaw-ui-next";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { type ReactNode } from "react";
import { IntlProvider } from "react-intl";

import { StaffPasswordChangeDialog } from "./StaffPasswordChangeDialog";

type MutationOptions = { onCompleted: (data: ChangeUserPasswordMutation) => void };

const mockChangePassword = jest.fn();
const mockNotify = jest.fn();
let mutationOptions: MutationOptions;

jest.mock("@dashboard/graphql", () => ({
  ...jest.requireActual<object>("@dashboard/graphql"),
  useChangeUserPasswordMutation: jest.fn((options: MutationOptions) => {
    mutationOptions = options;

    return [mockChangePassword, { status: "default" }];
  }),
}));

jest.mock("@dashboard/hooks/useNotifier/useNotifier", () => ({
  useNotifier: jest.fn(() => mockNotify),
}));

jest.mock("@dashboard/auth/hooks/useLastLoginMethod", () => ({
  useLastLoginMethod: (): { hasUserLoggedViaExternalMethod: boolean } => ({
    hasUserLoggedViaExternalMethod: false,
  }),
}));

const TestWrapper = ({ children }: { children: ReactNode }): React.ReactNode => (
  <IntlProvider defaultLocale="en" locale="en">
    <ThemeProvider>{children}</ThemeProvider>
  </IntlProvider>
);

const renderDialog = (onClose = jest.fn()): void => {
  render(
    <TestWrapper>
      <StaffPasswordChangeDialog open onClose={onClose} onForgotPassword={jest.fn()} />
    </TestWrapper>,
  );
};

const fillForm = ({ confirm = "new-secret" }: { confirm?: string } = {}): void => {
  fireEvent.change(screen.getByTestId("old-password"), { target: { value: "old-secret" } });
  fireEvent.change(screen.getByTestId("new-password"), { target: { value: "new-secret" } });
  fireEvent.change(screen.getByTestId("confirm-password"), { target: { value: confirm } });
};

describe("StaffPasswordChangeDialog", () => {
  beforeEach(() => {
    mockChangePassword.mockClear();
    mockNotify.mockClear();
  });

  it("keeps submit disabled while the new passwords do not match", () => {
    // Arrange
    renderDialog();

    // Act
    fillForm({ confirm: "typo" });

    // Assert
    expect(screen.getByText("Passwords don’t match")).toBeInTheDocument();
    expect(screen.getByTestId("submit")).toBeDisabled();
  });

  it("sends the current and new password without an email round-trip", () => {
    // Arrange
    renderDialog();

    // Act
    fillForm();
    fireEvent.click(screen.getByTestId("submit"));

    // Assert
    expect(mockChangePassword).toHaveBeenCalledWith({
      variables: { oldPassword: "old-secret", newPassword: "new-secret" },
    });
  });

  it("shows an inline error when the current password is wrong", () => {
    // Arrange
    const onClose = jest.fn();
    const response: ChangeUserPasswordMutation = {
      __typename: "Mutation",
      passwordChange: {
        __typename: "PasswordChange",
        errors: [
          {
            __typename: "AccountError",
            code: AccountErrorCode.INVALID_CREDENTIALS,
            field: "oldPassword",
            addressType: null,
            message: "Old password isn't valid.",
            attributes: null,
          },
        ],
      },
    };

    renderDialog(onClose);
    fillForm();

    // Act
    act(() => mutationOptions.onCompleted(response));

    // Assert
    expect(screen.getByText("Current password is incorrect")).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
    expect(mockNotify).not.toHaveBeenCalled();
  });

  it("closes and confirms on success", () => {
    // Arrange
    const onClose = jest.fn();
    const response: ChangeUserPasswordMutation = {
      __typename: "Mutation",
      passwordChange: { __typename: "PasswordChange", errors: [] },
    };

    renderDialog(onClose);

    // Act
    act(() => mutationOptions.onCompleted(response));

    // Assert
    expect(onClose).toHaveBeenCalled();
    expect(mockNotify).toHaveBeenCalledWith({ status: "success", text: "Password changed" });
  });
});
