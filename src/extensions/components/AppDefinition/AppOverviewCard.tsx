import { DetailSettingsCard } from "@dashboard/components/DetailSettingsCard/DetailSettingsCard";
import { ExternalLinkNext } from "@dashboard/components/ExternalLink/ExternalLink";
import { iconSize, iconStrokeWidthBySize } from "@dashboard/components/icons";
import { buttonMessages } from "@dashboard/intl";
import { Box, Text } from "@saleor/macaw-ui-next";
import { Copy } from "lucide-react";
import { type ReactNode } from "react";
import { useIntl } from "react-intl";

import { CopyButton } from "./AppConnectionsCard";
import styles from "./AppDefinition.module.css";
import { manifestMessages } from "./messages";

export const OverviewField = ({ label, children }: { label: string; children: ReactNode }) => (
  <Box className={styles.field}>
    <Text size={3} color="default2">
      {label}
    </Text>
    <Box display="flex" alignItems="center" justifyContent="flex-end" gap={2} __minWidth="0">
      {children}
    </Box>
  </Box>
);

export const MonoText = ({ text }: { text: string }) => (
  <Text size={3} className={styles.mono}>
    {text}
  </Text>
);

/** Shows the value with a copy button that slides in on hover, like the Connections rows. */
export const CopyOnClick = ({ text }: { text: string }) => {
  const intl = useIntl();

  return (
    <Box display="flex" alignItems="center" __minWidth="0">
      <MonoText text={text} />
      <Box className={styles.rowActions}>
        <CopyButton
          label={intl.formatMessage(buttonMessages.copyToClipboard)}
          getText={() => text}
          icon={<Copy size={iconSize.small} strokeWidth={iconStrokeWidthBySize.small} />}
          testId="overview-copy-value"
        />
      </Box>
    </Box>
  );
};

/** About, the fields passed as children, then the app's links. */
export const AppOverviewCard = ({
  about,
  homepageUrl,
  supportUrl,
  dataPrivacyUrl,
  children,
}: {
  about: string | null;
  homepageUrl: string | null;
  supportUrl: string | null;
  dataPrivacyUrl: string | null;
  children?: ReactNode;
}) => {
  const intl = useIntl();
  const links = [
    { url: homepageUrl, label: manifestMessages.homepage },
    { url: supportUrl, label: manifestMessages.support },
    { url: dataPrivacyUrl, label: manifestMessages.privacyPolicy },
  ].filter((link): link is typeof link & { url: string } => !!link.url);

  return (
    <DetailSettingsCard title={intl.formatMessage(manifestMessages.overview)}>
      <Box display="flex" flexDirection="column" gap={2}>
        {about && (
          <Text size={3} color="default2">
            {about}
          </Text>
        )}
        <Box>
          {children}
          {links.length > 0 && (
            <OverviewField label={intl.formatMessage(manifestMessages.links)}>
              {links.map(link => (
                <ExternalLinkNext key={link.url} href={link.url} target="_blank" color="accent1">
                  {intl.formatMessage(link.label)}
                </ExternalLinkNext>
              ))}
            </OverviewField>
          )}
        </Box>
      </Box>
    </DetailSettingsCard>
  );
};
