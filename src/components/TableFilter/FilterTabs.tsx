import { Tabs } from "@material-ui/core";
import clsx from "clsx";
import type * as React from "react";

import styles from "./FilterTabs.module.css";

interface FilterTabsProps {
  children?: React.ReactNode;
  className?: string;
  currentTab: number | undefined;
  /** Removes default page-level left padding — use inside modals or other padded containers. */
  flush?: boolean;
}

const FilterTabs = ({ children, className, currentTab, flush = false }: FilterTabsProps) => {
  return (
    <Tabs
      className={clsx(styles.tabsRoot, flush && styles.tabsRootFlush, className)}
      value={currentTab}
      indicatorColor="primary"
    >
      {children}
    </Tabs>
  );
};

export default FilterTabs;
