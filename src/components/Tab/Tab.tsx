import { Text } from "@saleor/macaw-ui-next";
import clsx from "clsx";
import type * as React from "react";

import styles from "./Tab.module.css";

interface TabProps<T> {
  children?: React.ReactNode;
  isActive: boolean;
  changeTab: (index: T) => void;
  testId?: string;
  className?: string;
}

export function Tab<T>(value: T) {
  const Component = (props: TabProps<T>) => {
    const { children, isActive, changeTab, testId, className } = props;

    return (
      <Text
        as="span"
        data-test-id={testId}
        className={clsx(
          {
            [styles.root]: true,
            [styles.active]: isActive,
          },
          className,
        )}
        onClick={() => changeTab(value)}
      >
        {children}
      </Text>
    );
  };

  return Component;
}
