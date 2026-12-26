import clsx from "clsx";
import type * as React from "react";

import AvatarImage from "./AvatarImage";
import styles from "./TableCellAvatar.module.css";

export interface AvatarProps {
  initials?: string;
  thumbnail?: string;
  alignRight?: boolean;
  avatarProps?: string;
  children?: React.ReactNode | React.ReactNode[];
  badge?: React.ReactNode;
  className?: string;
}

const Avatar = ({
  children,
  alignRight,
  initials,
  thumbnail,
  avatarProps,
  badge,
  className,
}: AvatarProps) => {
  return (
    <div
      className={clsx(styles.content, className, {
        [styles.alignRight]: alignRight,
      })}
    >
      {badge}
      <AvatarImage thumbnail={thumbnail} initials={initials} avatarProps={avatarProps} />
      {!alignRight && <div className={styles.children}>{children}</div>}
    </div>
  );
};

export default Avatar;
