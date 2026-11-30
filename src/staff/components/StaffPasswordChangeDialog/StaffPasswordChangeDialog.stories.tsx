import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { StaffPasswordChangeDialog } from "./StaffPasswordChangeDialog";

const meta: Meta<typeof StaffPasswordChangeDialog> = {
  title: "Staff/StaffPasswordChangeDialog",
  component: StaffPasswordChangeDialog,
  args: {
    open: true,
    onClose: fn(),
    onForgotPassword: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof StaffPasswordChangeDialog>;

export const Default: Story = {};

export const PasswordsDoNotMatch: Story = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement.ownerDocument.body);

    await userEvent.type(canvas.getByTestId("old-password"), "current-secret");
    await userEvent.type(canvas.getByTestId("new-password"), "new-secret-1");
    await userEvent.type(canvas.getByTestId("confirm-password"), "new-secret-2");

    await expect(canvas.getByText("Passwords don’t match")).toBeInTheDocument();
    await expect(canvas.getByTestId("submit")).toBeDisabled();
  },
};
