<script lang="ts">
  import type { WebhookEventPickerProps } from "./WebhookEventPickerProps.ts";

  const { eventTypes, selected, disabled, onToggle }: WebhookEventPickerProps =
    $props();
</script>

<fieldset class="trakt-webhook-event-picker" {disabled}>
  <legend class="legend">Event types</legend>
  {#each eventTypes as row (row.name)}
    <div class="event">
      <label class="event-label"
        ><input
          type="checkbox"
          checked={selected.includes(row.name)}
          onchange={() => onToggle(row.name)}
        /><span class="event-text"
          ><code class="event-name">{row.name}</code><span class="event-desc"
            >{row.description}</span
          ></span
        ></label
      >
    </div>
  {/each}
</fieldset>

<style lang="scss">
  .trakt-webhook-event-picker {
    display: grid;
    gap: var(--gap-s);
    min-inline-size: 0;
    margin: 0;
    padding: 0;
    border: 0;

    .legend {
      padding: 0;
      margin-block-end: var(--gap-xs);
      font-size: var(--ni-14);
      font-weight: 600;
    }

    .event {
      display: grid;
      gap: var(--gap-xs);
      padding: var(--gap-s) var(--gap-m);
      border: var(--border-thickness-xxs) solid var(--color-border);
      border-radius: var(--radius-control);
    }

    .event-label {
      display: flex;
      align-items: flex-start;
      gap: var(--ni-10);
      cursor: pointer;

      input {
        margin-block-start: var(--ni-4);
        accent-color: var(--color-accent);
      }
    }

    .event-text {
      display: grid;
      gap: var(--gap-micro);
      min-inline-size: 0;
    }

    .event-name {
      font-size: var(--ni-14);
      overflow-wrap: anywhere;
    }

    .event-desc {
      color: var(--color-muted);
      font-size: var(--ni-14);
      line-height: 1.5;
    }
  }
</style>
