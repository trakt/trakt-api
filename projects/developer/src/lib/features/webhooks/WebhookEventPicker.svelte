<script lang="ts">
  import JsonHighlight from "$lib/features/developer/JsonHighlight.svelte";
  import { tokenizeJson } from "$lib/features/developer/tokenizeJson.ts";
  import type { WebhookEventPickerProps } from "./WebhookEventPickerProps.ts";

  const { eventTypes, selected, disabled, onToggle }: WebhookEventPickerProps =
    $props();

  const rows = $derived(
    eventTypes.map((eventType) => ({
      ...eventType,
      tokens: tokenizeJson(
        JSON.stringify(eventType.example, null, 2) ?? "null",
      ),
    })),
  );
</script>

<fieldset class="trakt-webhook-event-picker" {disabled}>
  <legend class="legend">Event types</legend>
  {#each rows as row (row.name)}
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
      <details class="example">
        <summary class="example-summary"
          >Example payload<span class="visually-hidden">
            for {row.name}</span
          ></summary
        >
        <pre class="example-body"><code
            ><JsonHighlight tokens={row.tokens} /></code
          ></pre>
      </details>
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

    .example-summary {
      color: var(--color-muted);
      font-size: var(--ni-12);
      cursor: pointer;
    }

    .example-body {
      margin: var(--gap-xs) 0 0;
      padding: var(--gap-s);
      overflow: auto;
      max-block-size: var(--ni-256);
      border-radius: var(--radius-control);
      background: var(--color-canvas);
      font-size: var(--ni-12);
      line-height: 1.6;
    }

    .visually-hidden {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
</style>
