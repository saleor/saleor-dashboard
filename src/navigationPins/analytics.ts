import { type PinScope } from "./types";

interface NavigationPinChangedProperties {
  action: "pin" | "unpin";
  result: "error" | "success";
  scope: PinScope;
  source: "account_settings" | "model_list" | "organization_pins" | "sidebar";
  target: string;
}

export const getNavigationPinChangedProperties = ({
  action,
  result,
  scope,
  source,
  target,
}: NavigationPinChangedProperties): NavigationPinChangedProperties => ({
  action,
  result,
  scope,
  source,
  target,
});
