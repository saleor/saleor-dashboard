import { type AppManifestFragment } from "@dashboard/graphql";

type ExtensionInstallSource = "link" | "manual";

/** What is being installed. URLs are reduced to their host (`urlHost`). */
export interface ExtensionInstallProperties {
  extension_origin: "saleor" | "third_party";
  identifier: string;
  manifest_host: string;
  name: string;
  version: string | null;
  /** Full manifest, third-party apps only. */
  manifest?: AppManifestFragment;
}

type ExtensionOrigin = "saleor" | "third_party" | "unknown";

interface NavigationPinChangedProperties {
  action: "pin" | "unpin";
  result: "error" | "success";
  scope: "organization" | "user";
  source: "account_settings" | "model_list" | "organization_pins" | "sidebar";
  target: string;
}

export interface AnalyticsEventMap {
  $pageview: {
    normalized_path: string;
  };
  contextual_link_clicked: {
    type: string;
  };
  channel_bulk_publish_completed: {
    failed_product_count: number;
    price_mode: "keep_existing" | "set_price";
    product_count: number;
    publish_enabled: boolean;
    result: "failure" | "partial_success" | "success";
    stock_enabled: boolean;
  };
  channel_bulk_publish_started: {
    price_mode: "keep_existing" | "set_price";
    product_count: number;
    publish_enabled: boolean;
    stock_enabled: boolean;
  };
  command_palette_copy_id: {
    view: string;
  };
  configuration_search_result_clicked: {
    input_method: "keyboard" | "mouse";
    position: number;
    result_count: number;
    result_id: string;
    result_kind: "hub" | "section" | "setting";
  };
  configuration_search_no_results: {
    query_length: "1-3" | "4-10" | "11+";
  };
  connection_lost: {
    cause: "offline" | "unreachable";
    /** 0 when requests got no response at all. */
    http_status: number;
  };
  connection_restored: {
    cause: "offline" | "unreachable";
    duration: "0-10s" | "10-60s" | "1-5m" | "5m+";
    try_now_count: number;
  };
  draft_order_voucher_changed:
    | { action: "apply"; mode: "manual" | "picker"; result: "error" | "success" }
    | { action: "remove"; result: "error" | "success" };
  customer_type_assigned_to_customer: {
    result: "error" | "success";
  };
  customer_type_attribute_assignment_changed: {
    action: "assign" | "reorder" | "unassign";
    result: "error" | "success";
  };
  customer_type_created: {
    result: "error" | "success";
  };
  customer_type_set_as_default: {
    result: "error" | "success";
  };
  environment_data_reset: {
    kind: "database" | "orders" | "sample_data";
  };
  environment_switched: {
    domain: string;
  };
  environment_switcher_opened: undefined;
  extensions_explore_viewed: undefined;
  custom_extension_created: {
    permission_count: number;
    result: "error" | "success";
  };
  custom_extension_deleted: {
    result: "error" | "success";
  };
  custom_extension_token_created: {
    result: "error" | "success";
  };
  custom_extension_webhook_created: {
    async_events: string[];
    has_custom_headers: boolean;
    has_subscription_query: boolean;
    result: "error" | "success";
    sync_events: string[];
    target_host: string;
  };
  extension_install_clicked: {
    manifest_host: string;
  };
  extension_installation_abandoned: Partial<Omit<ExtensionInstallProperties, "manifest">> & {
    can_install: boolean;
    manifest_loaded: boolean;
    source: ExtensionInstallSource;
  };
  extension_installation_completed: {
    result: "error" | "success";
  };
  extension_installation_opened: {
    source: ExtensionInstallSource;
  };
  extension_installation_started: ExtensionInstallProperties & {
    source: ExtensionInstallSource;
  };
  app_widget_link_clicked: {
    app_identifier: string;
    extension_origin: ExtensionOrigin;
    /** `widget_header` is the app name above an iframe widget; the rest are link-style widgets. */
    link: "app_page" | "new_tab" | "popup" | "widget_header";
    mount: string;
  };
  extension_preference_changed: {
    action: "hide" | "pin" | "show" | "unpin";
    app_identifier: string;
    extension_origin: ExtensionOrigin;
    mount: string;
    result: "error" | "success";
    surface: "account_settings" | "entity_page" | "home";
  };
  home_onboarding_mark_all_steps_completed: undefined;
  home_onboarding_step_click: {
    step_id: string;
  };
  home_onboarding_step_complete_click: {
    step_id: string;
  };
  home_widget_opened: {
    extension_origin?: "saleor" | "third_party";
    source: "home_tab" | "sidebar";
    widget_kind: "fullscreen" | "grid";
  };
  list_filter_applied: {
    filter_count: number;
    filter_keys: string[];
    query_api_type: "filter" | "where";
  };
  list_filter_cleared: {
    query_api_type: "filter" | "where";
  };
  list_filter_preset_changed: {
    action: "deleted" | "saved" | "selected" | "updated";
    preset_kind: "built_in" | "custom";
  };
  navigation_pin_changed: NavigationPinChangedProperties;
  navigation_pin_opened: {
    scope: "organization" | "user";
    target: string;
  };
  product_rating_submitted: undefined;
  product_media_translation_opened: {
    source: "media_editor" | "translation_context";
  };
  product_media_translation_saved: {
    language_code: string;
    mode: "bulk" | "single";
    result: "error" | "success";
  };
  "ripples.modal-opened": undefined;
  setup_checklist_dismissed: {
    completed_steps: number;
    core_ready: boolean;
    entity_type: "channel" | "product" | "warehouse";
    total_steps: number;
  };
  setup_checklist_reopened: {
    entity_type: "channel" | "product" | "warehouse";
  };
  sidebar_collapse_toggled: {
    source: "button" | "shortcut";
    state: "collapsed" | "expanded";
  };
  sidebar_drawer_opened: {
    layout: "drawer" | "rail";
  };
  snapshot_created: undefined;
  snapshot_deleted: undefined;
  snapshot_restored: {
    source: "other_environment" | "own";
  };
  snapshots_page_viewed: undefined;
  warehouse_channels_changed: {
    action: "assign" | "remove";
    channel_count: number;
    result: "error" | "partial_success" | "success";
  };
  warehouse_shipping_zones_changed: {
    action: "assign" | "remove";
    result: "error" | "partial_success" | "success";
    zone_count: number;
  };
  setup_checklist_step_clicked: {
    completed_steps: number;
    core_ready: boolean;
    entity_type: "channel" | "product";
    step_id: string;
    total_steps: number;
  };
}

export type AnalyticsEventName = keyof AnalyticsEventMap;

export type AnalyticsEventArguments<EventName extends AnalyticsEventName> =
  AnalyticsEventMap[EventName] extends undefined
    ? [event: EventName]
    : [event: EventName, properties: AnalyticsEventMap[EventName]];

export type TrackEvent = <EventName extends AnalyticsEventName>(
  ...args: AnalyticsEventArguments<EventName>
) => void;
