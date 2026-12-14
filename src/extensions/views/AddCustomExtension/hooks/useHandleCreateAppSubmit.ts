import { useAnalytics } from "@dashboard/components/ProductAnalytics/useAnalytics";
import { ExtensionsUrls } from "@dashboard/extensions/urls";
import { AppErrorCode, type PermissionEnum, useAppCreateMutation } from "@dashboard/graphql";
import useNavigator from "@dashboard/hooks/useNavigator";
import { useNotifier } from "@dashboard/hooks/useNotifier/useNotifier";
import { commonMessages } from "@dashboard/intl";
import { type SubmitHandler, type UseFormSetError } from "react-hook-form";
import { useIntl } from "react-intl";

import { type CustomExtensionFormData } from "../AddCustomExtension";

export const useHandleCreateAppSubmit = ({
  setToken,
  setError,
}: {
  setToken: (token: string) => void;
  setError: UseFormSetError<CustomExtensionFormData>;
}) => {
  const intl = useIntl();
  const notify = useNotifier();

  const navigate = useNavigator();
  const { trackEvent } = useAnalytics();

  const [createApp] = useAppCreateMutation({
    onCompleted: data => {
      if (data?.appCreate?.errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({ id: "GyXEWS", defaultMessage: "App created" }),
        });

        if (data.appCreate?.authToken) {
          setToken(data.appCreate.authToken);
        } else {
          notify({
            status: "error",
            text: intl.formatMessage(commonMessages.somethingWentWrong),
          });
        }

        if (data.appCreate?.app?.id) {
          navigate(ExtensionsUrls.editCustomExtensionUrl(data.appCreate.app.id));
        } else {
          navigate(ExtensionsUrls.resolveInstalledExtensionsUrl());
        }
      } else if (data?.appCreate?.errors) {
        data.appCreate.errors.forEach(error => {
          switch (error.code) {
            case AppErrorCode.INVALID:
            case AppErrorCode.REQUIRED:
            case AppErrorCode.UNIQUE:
              if (error.field === "name") {
                setError("appName", {
                  message: error.message || intl.formatMessage(commonMessages.requiredField),
                });
              }

              break;

            case AppErrorCode.OUT_OF_SCOPE_PERMISSION:
              if (error.permissions) {
                error.permissions.forEach(permission => {
                  setError(`permissions.${permission}`, {
                    message: intl.formatMessage({
                      id: "e9z98s",
                      defaultMessage: "You don't have access to this permission",
                    }),
                  });
                });
              }

              break;

            case AppErrorCode.FORBIDDEN:
              notify({
                status: "error",
                text: error.message || intl.formatMessage(commonMessages.insufficientPermissions),
              });
              break;

            default:
              // For any other errors, show a notification
              notify({
                status: "error",
                text: error.message || intl.formatMessage(commonMessages.somethingWentWrong),
              });
          }
        });
      }
    },
  });

  const submitCreateApp: SubmitHandler<CustomExtensionFormData> = async data => {
    const permissions = Object.entries(data.permissions)
      .filter(([_, value]) => value)
      .map(([key]) => key as PermissionEnum);
    const result = await createApp({
      variables: {
        input: {
          name: data.appName,
          permissions,
        },
      },
    });

    trackEvent("custom_extension_created", {
      permission_count: permissions.length,
      result: result.data?.appCreate?.errors?.length === 0 ? "success" : "error",
    });
  };

  return submitCreateApp;
};
