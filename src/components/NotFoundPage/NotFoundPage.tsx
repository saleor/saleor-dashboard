import notFoundImage from "@assets/images/not-found-404.svg";
import { Button, Text } from "@saleor/macaw-ui-next";
import SVG from "react-inlinesvg";
import { FormattedMessage } from "react-intl";
import { Link } from "react-router-dom";

import styles from "./NotFoundPage.module.css";

type NotFoundPageProps =
  | {
      onBack: () => void;
      backHref?: never;
    }
  | {
      onBack?: never;
      backHref: string;
    };

const NotFoundPage = (props: NotFoundPageProps) => {
  const { onBack, backHref } = props;

  return (
    <div className={styles.root}>
      <div className={styles.container}>
        <div className={styles.innerContainer}>
          <div>
            <Text size={6} fontWeight="bold" lineHeight={3}>
              <FormattedMessage id="yH56V+" defaultMessage="Ooops!..." />
            </Text>
            <Text size={4} fontWeight="bold" lineHeight={2} display="block">
              <FormattedMessage id="bj6pTd" defaultMessage="Something's missing" />
            </Text>
            <Text display="block">
              <FormattedMessage id="nRiOg+" defaultMessage="Sorry, the page was not found" />
            </Text>
          </div>
          <div>
            <Button
              className={styles.button}
              variant="primary"
              onClick={onBack}
              {...(backHref ? { as: Link, to: backHref } : {})}
            >
              <FormattedMessage
                id="95oJ5d"
                defaultMessage="Go back to dashboard"
                description="button"
              />
            </Button>
          </div>
        </div>
        <div>
          <SVG className={styles.notFoundImage} src={notFoundImage} />
        </div>
      </div>
    </div>
  );
};

NotFoundPage.displayName = "NotFoundPage";
export default NotFoundPage;
