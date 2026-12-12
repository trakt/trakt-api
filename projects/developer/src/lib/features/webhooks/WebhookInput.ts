export type WebhookInput = {
  url: string;
  event_types: ReadonlyArray<string>;
  paused?: boolean;
};
