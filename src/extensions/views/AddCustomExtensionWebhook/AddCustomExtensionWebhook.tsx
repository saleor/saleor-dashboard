import { urlHost } from "@dashboard/components/ProductAnalytics/sanitizeAnalyticsUrl";
import { useAnalytics } from "@dashboard/components/ProductAnalytics/useAnalytics";
import { WindowTitle } from "@dashboard/components/WindowTitle";
import { ExtensionsUrls } from "@dashboard/extensions/urls";
import {
  useAppQuery,
  useWebhookCreateMutation,
  WebhookEventTypeAsyncEnum,
} from "@dashboard/graphql";
import useNavigator from "@dashboard/hooks/useNavigator";
import { useNotifier } from "@dashboard/hooks/useNotifier/useNotifier";
import { extractMutationErrors } from "@dashboard/misc";
import { useIntl } from "react-intl";

import {
  WebhookDetailsPage,
  type WebhookFormData,
} from "../../components/WebhookDetailsPage/WebhookDetailsPage";
import { useAvailableEvents } from "../../hooks/useAvailableEvents";

interface CustomAppWebhookCreateProps {
  appId: string;
}

export const AddCustomExtensionWebhook = ({ appId }: CustomAppWebhookCreateProps) => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const intl = useIntl();
  const { trackEvent } = useAnalytics();
  const { data } = useAppQuery({
    variables: { id: appId, hasManagedAppsPermission: true },
  });
  const availableEvents = useAvailableEvents();
  const [webhookCreate, webhookCreateOpts] = useWebhookCreateMutation({
    onCompleted: data => {
      const webhook = data.webhookCreate?.webhook;

      if (webhook && data?.webhookCreate?.errors.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({ id: "yAgKyi", defaultMessage: "Webhook created" }),
        });
        navigate(ExtensionsUrls.resolveEditCustomExtensionWebhookUrl(appId, webhook.id));
      }
    },
  });
  const handleSubmit = async (data: WebhookFormData) => {
    const asyncEvents = data.asyncEvents.includes(WebhookEventTypeAsyncEnum.ANY_EVENTS)
      ? [WebhookEventTypeAsyncEnum.ANY_EVENTS]
      : data.asyncEvents;
    const errors = await extractMutationErrors(
      webhookCreate({
        variables: {
          input: {
            app: appId,
            syncEvents: data.syncEvents,
            asyncEvents,
            isActive: data.isActive,
            name: data.name,
            secretKey: data.secretKey,
            targetUrl: data.targetUrl,
            query: data.subscriptionQuery,
            customHeaders: data.customHeaders,
          },
        },
      }),
    );

    trackEvent("custom_extension_webhook_created", {
      async_events: asyncEvents,
      sync_events: data.syncEvents,
      // Never the headers themselves: they carry bearer tokens.
      has_custom_headers: !!data.customHeaders && data.customHeaders !== "{}",
      has_subscription_query: !!data.subscriptionQuery,
      target_host: urlHost(data.targetUrl),
      result: errors.length === 0 ? "success" : "error",
    });

    return errors;
  };

  return (
    <>
      <WindowTitle
        title={intl.formatMessage({
          id: "JVaz1C",
          defaultMessage: "Create Webhook",
          description: "window title",
        })}
      />
      <WebhookDetailsPage
        appId={appId}
        appName={data?.app?.name ?? ""}
        disabled={false}
        errors={webhookCreateOpts.data?.webhookCreate?.errors ?? []}
        onSubmit={handleSubmit}
        saveButtonBarState={webhookCreateOpts.status}
        availableEvents={availableEvents}
      />
    </>
  );
};

AddCustomExtensionWebhook.displayName = "CustomAppWebhookCreate";
