import { rippleSaleorMcp } from "@dashboard/home/ripples/saleorMcp";
import type { Meta, StoryFn, StoryObj } from "@storybook/react-vite";
import { withExistingUser } from "@storybookUtils/withExistingUser";
import { MemoryRouter } from "react-router-dom";

import { McpVideoAnnouncement } from "./McpVideoAnnouncement";

const RIPPLE_STORAGE_KEY = "dashboard-ripples";

const meta: Meta<typeof McpVideoAnnouncement> = {
  title: "Ripples / McpVideoAnnouncement",
  component: McpVideoAnnouncement,
  parameters: {
    layout: "fullscreen",
  },
  beforeEach: () => {
    localStorage.removeItem(RIPPLE_STORAGE_KEY);
  },
  decorators: [
    withExistingUser,
    (Story: StoryFn): JSX.Element => (
      <MemoryRouter>
        <div
          style={{
            height: "100vh",
            background: "var(--mu-colors-background-default2)",
          }}
        >
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof McpVideoAnnouncement>;

export const Default: Story = {
  args: {
    model: rippleSaleorMcp,
  },
};
