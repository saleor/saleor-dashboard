import clsx from "clsx";
import type * as React from "react";

import styles from "./TabContainer.module.css";

interface TabContainerProps {
  children: React.ReactNode | React.ReactNodeArray;
  className?: string;
}

export const TabContainer = (props: TabContainerProps) => {
  const { children } = props;

  return <div className={clsx(styles.root, props.className)}>{children}</div>;
};

TabContainer.displayName = "TabContainer";
