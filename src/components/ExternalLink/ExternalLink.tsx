import { sprinkles, Text, type TextProps } from "@saleor/macaw-ui-next";
import { type HTMLAttributes } from "react";

interface ExternalLinkProps extends React.HTMLProps<HTMLAnchorElement> {
  href: string;
  className?: string;
}

/**
 * @deprecated use ExternalLinkNext
 */
const ExternalLink = (props: ExternalLinkProps) => {
  const { className, children, href, target, rel, ...rest } = props;
  const opensNewTab = target === "_blank";

  return (
    <a
      href={href}
      className={sprinkles({ textDecoration: "none" })}
      target={target}
      rel={(rel ?? opensNewTab) ? "noopener noreferrer" : ""}
      {...rest}
    >
      <Text className={className} color="default1">
        {children}
      </Text>
    </a>
  );
};

ExternalLink.displayName = "ExternalLink";

export const ExternalLinkNext = (
  props: TextProps & Omit<HTMLAttributes<HTMLAnchorElement>, "children">,
) => {
  const opensNewTab = props.target === "_blank";

  return (
    <Text
      textDecoration="none"
      {...props}
      as="a"
      rel={(props.rel ?? opensNewTab) ? "noopener noreferrer" : ""}
    />
  );
};
