import { Tab } from "@material-ui/core";
import clsx from "clsx";

import styles from "./FilterTab.module.css";

interface FilterTabProps {
  onClick: () => void;
  label: string;
  selected?: boolean;
  value?: number;
}

export const FilterTab = (props: FilterTabProps) => {
  const { onClick, label, selected, value } = props;

  return (
    <Tab
      disableRipple
      label={label}
      classes={{
        root: styles.tabRoot,
        wrapper: clsx(styles.tabLabel, {
          [styles.selectedTabLabel]: selected,
        }),
      }}
      onClick={onClick}
      value={value}
    />
  );
};
FilterTab.displayName = "FilterTab";
export default FilterTab;
