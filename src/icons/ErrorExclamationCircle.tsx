import { type SVGProps } from "react";

export const ErrorExclamationCircleIcon = (props: SVGProps<SVGSVGElement>): JSX.Element => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
    <circle cx="12" cy="12" r="12" fill="#FE6D76" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.75 6H11.25V15H12.75V6ZM12.75 16.5H11.25V18H12.75V16.5Z"
      fill="white"
    />
  </svg>
);
