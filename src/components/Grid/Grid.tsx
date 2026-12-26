import clsx from "clsx";
import type * as React from "react";

import styles from "./Grid.module.css";

type GridVariant = "default" | "inverted" | "uniform";
interface GridProps {
  children: React.ReactNodeArray | React.ReactNode;
  className?: string;
  variant?: GridVariant;
  // TODO: Remove me, no longer styled
  richText?: boolean;
}

export const Grid = ({ className, children, variant = "default" }: GridProps) => (
  <div
    className={clsx(className, styles.root, {
      [styles.default]: variant === "default",
      [styles.inverted]: variant === "inverted",
      [styles.uniform]: variant === "uniform",
    })}
  >
    {children}
  </div>
);

Grid.displayName = "Grid";
export default Grid;
