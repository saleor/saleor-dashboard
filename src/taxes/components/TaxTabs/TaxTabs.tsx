import { taxesMessages } from "@dashboard/taxes/messages";
import { type TaxTab } from "@dashboard/taxes/urls";
import { Box, Text } from "@saleor/macaw-ui-next";
import { type KeyboardEvent, useRef } from "react";
import { type MessageDescriptor, useIntl } from "react-intl";

const tabs: Array<{ value: TaxTab; label: MessageDescriptor }> = [
  { value: "channels", label: taxesMessages.channelsSection },
  { value: "countries", label: taxesMessages.countriesSection },
  { value: "tax-classes", label: taxesMessages.taxClassesSection },
];

interface TaxTabsProps {
  value: TaxTab;
  onChange: (tab: TaxTab) => void;
}

export const TaxTabs = ({ value, onChange }: TaxTabsProps): JSX.Element => {
  const intl = useIntl();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (event: KeyboardEvent, index: number): void => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];

    if (!step) {
      return;
    }

    event.preventDefault();

    const next = (index + step + tabs.length) % tabs.length;

    tabRefs.current[next]?.focus();
    onChange(tabs[next].value);
  };

  return (
    <Box display="flex" gap={3} role="tablist">
      {tabs.map((tab, index) => {
        const selected = tab.value === value;

        return (
          <Box
            as="button"
            type="button"
            key={tab.value}
            ref={(element: HTMLButtonElement | null) => {
              tabRefs.current[index] = element;
            }}
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            data-test-id={`${tab.value}-tab`}
            onClick={() => onChange(tab.value)}
            onKeyDown={(event: KeyboardEvent) => handleKeyDown(event, index)}
            height={10}
            paddingX={3}
            borderWidth={0}
            borderRadius={3}
            cursor="pointer"
            backgroundColor={
              selected ? "default1Pressed" : { default: "transparent", hover: "default1Hovered" }
            }
          >
            <Text size={2} fontWeight="medium">
              {intl.formatMessage(tab.label)}
            </Text>
          </Box>
        );
      })}
    </Box>
  );
};
