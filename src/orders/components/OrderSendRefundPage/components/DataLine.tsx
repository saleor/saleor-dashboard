import type * as React from "react";

import styles from "./DataLine.module.css";

interface DataLineProps {
  label: React.ReactNode;
  children: React.ReactNode;
}

export const DataLine = ({ label, children }: DataLineProps) => {
  return (
    <li>
      <dl className={styles.wrapper}>
        <dt>{label}</dt>
        <dd>{children}</dd>
      </dl>
    </li>
  );
};
