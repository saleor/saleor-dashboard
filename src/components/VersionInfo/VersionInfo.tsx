import { Text } from "@saleor/macaw-ui-next";

import styles from "./VersionInfo.module.css";

interface VersionInfoProps {
  dashboardVersion: string;
  coreVersion: string;
}

const VersionInfo = ({ dashboardVersion, coreVersion }: VersionInfoProps) => {
  if (!dashboardVersion || !coreVersion) {
    return null;
  }

  return (
    <Text size={2} fontWeight="light" className={styles.container}>
      <div className={styles.versionItem}>{`dashboard ${dashboardVersion}`}</div>
      <div className={styles.versionItem}>{`core v${coreVersion}`}</div>
    </Text>
  );
};

VersionInfo.displayName = "VersionInfo";
export default VersionInfo;
