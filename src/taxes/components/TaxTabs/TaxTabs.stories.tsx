import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { TaxTabs } from "./TaxTabs";

const meta: Meta<typeof TaxTabs> = {
  title: "Taxes/TaxTabs",
  component: TaxTabs,
  args: {
    value: "channels",
    onChange: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof TaxTabs>;

export const Channels: Story = {};

export const TaxClasses: Story = {
  args: { value: "tax-classes" },
};
