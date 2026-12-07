export interface AppWidgetCardExtension {
  label: string;
  /** Optional so stories and tests can omit them; used for analytics only. */
  mountName?: string;
  isSaleorOfficial?: boolean;
  app: {
    id: string;
    identifier?: string | null;
    name: string | null;
    brand?: { logo: { default: string } } | null;
  };
}
