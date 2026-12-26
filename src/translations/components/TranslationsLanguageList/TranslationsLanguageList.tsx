// @ts-strict-ignore
import { DashboardCard } from "@dashboard/components/Card";
import { ResponsiveTable } from "@dashboard/components/ResponsiveTable/ResponsiveTable";
import { TableBody, TableCell } from "@dashboard/components/Table/Table";
import TableRowLink from "@dashboard/components/TableRowLink/TableRowLink";
import { type LanguageFragment } from "@dashboard/graphql";
import { languageEntitiesUrl } from "@dashboard/translations/urls";
import { Skeleton } from "@saleor/macaw-ui-next";
import { clsx } from "clsx";
import { FormattedMessage } from "react-intl";

import { maybe, renderCollection } from "../../../misc";
import styles from "./TranslationsLanguageList.module.css";

interface TranslationsLanguageListProps {
  languages: LanguageFragment[];
}

const TranslationsLanguageList = (props: TranslationsLanguageListProps) => {
  const { languages } = props;

  return (
    <DashboardCard>
      <DashboardCard.Content>
        <ResponsiveTable>
          <TableBody data-test-id="translation-list-view">
            {renderCollection(
              languages,
              language => (
                <TableRowLink
                  data-test-id={language ? language.code : "skeleton"}
                  className={clsx({
                    [styles.link]: !!language,
                  })}
                  hover={!!language}
                  key={language ? language.code : "skeleton"}
                  href={language && languageEntitiesUrl(language.code, {})}
                >
                  <TableCell className={styles.capitalize}>
                    {maybe<React.ReactNode>(() => language.language, <Skeleton />)}
                  </TableCell>
                </TableRowLink>
              ),
              () => (
                <TableRowLink>
                  <TableCell colSpan={1}>
                    <FormattedMessage id="ptPPVk" defaultMessage="No languages found" />
                  </TableCell>
                </TableRowLink>
              ),
            )}
          </TableBody>
        </ResponsiveTable>
      </DashboardCard.Content>
    </DashboardCard>
  );
};

TranslationsLanguageList.displayName = "TranslationsLanguageList";
export default TranslationsLanguageList;
