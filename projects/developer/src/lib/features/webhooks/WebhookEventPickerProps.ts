import type { WebhookEventType } from './WebhookEventType.ts';

export type WebhookEventPickerProps = {
  eventTypes: ReadonlyArray<WebhookEventType>;
  selected: ReadonlyArray<string>;
  disabled: boolean;
  onToggle: (name: string) => void;
};
