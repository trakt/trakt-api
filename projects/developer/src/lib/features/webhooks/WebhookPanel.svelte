<script lang="ts">
  import { onMount } from "svelte";
  import { deleteWebhook } from "./deleteWebhook.ts";
  import { getWebhook } from "./getWebhook.ts";
  import { listWebhookEventTypes } from "./listWebhookEventTypes.ts";
  import { saveWebhook } from "./saveWebhook.ts";
  import { sendTestWebhook } from "./sendTestWebhook.ts";
  import { toggleEventType } from "./toggleEventType.ts";
  import { verifyWebhook } from "./verifyWebhook.ts";
  import type { Webhook } from "./Webhook.ts";
  import type { WebhookEventType } from "./WebhookEventType.ts";
  import WebhookEventPicker from "./WebhookEventPicker.svelte";
  import { webhookFailingNotice } from "./webhookFailingNotice.ts";
  import type { WebhookPanelProps } from "./WebhookPanelProps.ts";
  import WebhookSecret from "./WebhookSecret.svelte";
  import { webhookStatusHint } from "./webhookStatusHint.ts";
  import { webhookStatusLabel } from "./webhookStatusLabel.ts";
  import type { WebhookTestResult } from "./WebhookTestResult.ts";
  import { webhookTestMessage } from "./webhookTestMessage.ts";
  import { webhookUrlIssue } from "./webhookUrlIssue.ts";
  import { webhookVerificationMessage } from "./webhookVerificationMessage.ts";

  const { slot, appId, isOwner }: WebhookPanelProps = $props();

  let webhook = $state<Webhook | null>(null);
  let eventTypes = $state<WebhookEventType[]>([]);
  let url = $state("");
  let selected = $state<string[]>([]);
  let urlError = $state("");
  let testType = $state("");
  let testResult = $state<WebhookTestResult | null>(null);
  let confirmingDelete = $state(false);
  let loading = $state(true);
  let loadError = $state("");
  let busy = $state(false);
  let error = $state("");
  let notice = $state("");
  let alive = true;

  const status = $derived(webhook?.status);
  const failingNotice = $derived(
    webhook ? webhookFailingNotice(webhook) : null,
  );
  const canVerify = $derived(
    status === "unverified" ||
      status === "disabled" ||
      webhook?.verification?.ok === false,
  );
  const canPause = $derived(status === "active" || status === "paused");
  const canTest = $derived(
    !!webhook &&
      webhook.event_types.length > 0 &&
      (status === "active" || status === "paused"),
  );
  const chosenTestType = $derived(
    webhook?.event_types.includes(testType)
      ? testType
      : (webhook?.event_types.at(0) ?? ""),
  );

  onMount(() => {
    void load();
    return () => {
      alive = false;
    };
  });

  function useDraftFrom(next: Webhook | null) {
    webhook = next;
    url = next?.url ?? "";
    selected = next ? [...next.event_types] : [];
    urlError = "";
  }

  async function load() {
    loading = true;
    loadError = "";
    try {
      const [current, catalog] = await Promise.all([
        getWebhook({ slot, appId }),
        listWebhookEventTypes(slot),
      ]);
      if (!alive) return;
      eventTypes = catalog;
      useDraftFrom(current);
    } catch (cause) {
      if (alive)
        loadError =
          cause instanceof Error
            ? cause.message
            : "Could not load your webhook.";
    } finally {
      if (alive) loading = false;
    }
  }

  async function run(action: () => Promise<void>, fallback: string) {
    if (busy) return;
    busy = true;
    error = "";
    notice = "";
    try {
      await action();
    } catch (cause) {
      if (alive) error = cause instanceof Error ? cause.message : fallback;
    } finally {
      if (alive) busy = false;
    }
  }

  function save(event: SubmitEvent) {
    event.preventDefault();
    const issue = webhookUrlIssue(url);
    urlError = issue ?? "";
    if (issue) return;
    if (selected.length === 0) {
      error = "Choose at least one event type.";
      return;
    }

    void run(async () => {
      const saved = await saveWebhook({
        slot,
        appId,
        input: {
          url: url.trim(),
          event_types: selected,
          ...(webhook ? { paused: webhook.status === "paused" } : {}),
        },
      });
      if (!alive) return;
      useDraftFrom(saved);
      testResult = null;
      notice = "Webhook saved.";
    }, "Could not save your webhook.");
  }

  function verify() {
    void run(async () => {
      const verified = await verifyWebhook({ slot, appId });
      if (!alive) return;
      webhook = verified;
      if (verified.verification?.ok)
        notice = "Your URL passed the ownership check.";
    }, "Could not verify your webhook.");
  }

  function togglePause() {
    if (!webhook) return;
    const { url: savedUrl, event_types, status: current } = webhook;
    void run(async () => {
      const updated = await saveWebhook({
        slot,
        appId,
        input: {
          url: savedUrl,
          event_types,
          paused: current !== "paused",
        },
      });
      if (!alive) return;
      webhook = updated;
    }, "Could not change your webhook.");
  }

  function sendTest() {
    if (!chosenTestType) return;
    void run(async () => {
      testResult = null;
      const result = await sendTestWebhook({
        slot,
        appId,
        eventType: chosenTestType,
      });
      if (alive) testResult = result;
    }, "Could not send the test event.");
  }

  function remove() {
    void run(async () => {
      await deleteWebhook({ slot, appId });
      if (!alive) return;
      useDraftFrom(null);
      testResult = null;
      confirmingDelete = false;
      notice = "Webhook deleted.";
    }, "Could not delete your webhook.");
  }
</script>

<section class="trakt-webhook-panel" aria-labelledby="webhook-title">
  <h2 class="panel-title" id="webhook-title">Webhooks</h2>
  <p class="muted">
    Get a signed HTTP request at a URL you choose when something happens for
    your app's users. Each app has one webhook.
  </p>

  {#if loading}
    <p class="muted" role="status">Loading webhook…</p>
  {:else if loadError}
    <p class="error" role="alert">
      {loadError}<button class="action" onclick={load}>Retry</button>
    </p>
  {:else}
    {#if webhook && status}
      <div class="status">
        <span class="badge" data-status={status}
          >{webhookStatusLabel(status)}</span
        ><span class="muted">{webhookStatusHint(status)}</span>
      </div>
      {#if failingNotice}<p class="warning" role="status">
          {failingNotice}
        </p>{/if}
      {#if webhook.verification}<p
          class="verification"
          class:is-failed={!webhook.verification.ok}
          role="status"
        >
          {webhookVerificationMessage(webhook.verification)}
        </p>{/if}
    {/if}

    <form class="form" onsubmit={save} novalidate>
      <div class="field">
        <label class="field-label" for="webhook-url">Endpoint URL</label>
        <span class="hint" id="webhook-url-hint"
          >A public https URL on the default port. Saving it runs an ownership
          check: Trakt sends a signed <code>endpoint.verification</code> event
          and your server must answer 200 within 3 seconds with
          <code>{`{ "challenge": <data.challenge> }`}</code>.</span
        >
        <input
          class="input"
          id="webhook-url"
          type="url"
          inputmode="url"
          autocomplete="off"
          placeholder="https://example.com/trakt/webhook"
          aria-describedby={urlError
            ? "webhook-url-hint webhook-url-error"
            : "webhook-url-hint"}
          aria-invalid={urlError ? "true" : undefined}
          bind:value={url}
          disabled={busy}
        />
        {#if urlError}<span class="field-error" id="webhook-url-error"
            >{urlError}</span
          >{/if}
      </div>

      <WebhookEventPicker
        {eventTypes}
        {selected}
        disabled={busy}
        onToggle={(name) => (selected = toggleEventType(selected, name))}
      />

      <div class="actions">
        <button class="action primary" type="submit" disabled={busy}
          >{busy
            ? "Working…"
            : webhook
              ? "Save changes"
              : "Create webhook"}</button
        >
      </div>
    </form>

    {#if error}<p class="error" role="alert">{error}</p>{/if}
    {#if notice}<p class="notice" role="status">{notice}</p>{/if}

    {#if webhook}
      <div class="actions">
        {#if canVerify}<button class="action" disabled={busy} onclick={verify}
            >{status === "disabled" ? "Re-enable" : "Verify again"}</button
          >{/if}
        {#if canPause}<button
            class="action"
            disabled={busy}
            onclick={togglePause}
            >{status === "paused" ? "Resume" : "Pause"}</button
          >{/if}
        {#if !confirmingDelete}<button
            class="action danger"
            disabled={busy}
            onclick={() => (confirmingDelete = true)}>Delete webhook</button
          >{/if}
      </div>

      {#if confirmingDelete}<div class="confirm">
          <p class="muted">
            Delete this webhook? Trakt stops sending events to it and its
            signing secret is gone.
          </p>
          <div class="actions">
            <button class="action danger" disabled={busy} onclick={remove}
              >{busy ? "Deleting…" : "Delete webhook"}</button
            ><button
              class="action"
              disabled={busy}
              onclick={() => (confirmingDelete = false)}>Cancel</button
            >
          </div>
        </div>{/if}

      {#if canTest}<div class="test">
          <h3 class="label">Send test event</h3>
          <div class="test-row">
            <div class="select-control">
              <select
                class="select"
                aria-label="Event type to test"
                value={chosenTestType}
                onchange={(event) => (testType = event.currentTarget.value)}
                disabled={busy}
              >
                {#each webhook.event_types as name (name)}<option value={name}
                    >{name}</option
                  >{/each}
              </select>
            </div>
            <button class="action" disabled={busy} onclick={sendTest}
              >Send test event</button
            >
          </div>
          {#if testResult}<p
              class="verification"
              class:is-failed={!testResult.delivered}
              role="status"
            >
              {webhookTestMessage(testResult)}
            </p>{/if}
        </div>{/if}

      {#if isOwner}<WebhookSecret {slot} {appId} />{/if}
    {/if}

    <p class="muted facts">
      Events are signed with the Standard Webhooks headers
      <code>webhook-id</code>, <code>webhook-timestamp</code> and
      <code>webhook-signature</code>. Each event is sent once, with no retries
      and a 3 second timeout, so keep reconciling with the regular API.
    </p>
  {/if}
</section>

<style lang="scss">
  @use "../../../style/action-button" as action;
  @use "../../../style/select-caret" as caret;

  .trakt-webhook-panel {
    display: grid;
    gap: var(--gap-m);
    min-inline-size: 0;
    padding: var(--ni-28);
    border: var(--border-thickness-xxs) solid var(--color-border);
    border-radius: var(--radius-large);
    background: var(--color-surface);
    margin-block-end: var(--gap-l);

    .panel-title {
      margin: 0;
      font-size: var(--ni-18);
    }

    .label {
      margin: 0;
      font-size: var(--ni-14);
      font-weight: 600;
    }

    .muted,
    .hint,
    .notice,
    .warning,
    .verification,
    .error {
      margin: 0;
      font-size: var(--ni-14);
      line-height: 1.6;
    }

    .muted,
    .hint {
      color: var(--color-muted);
    }

    .hint {
      font-size: var(--ni-12);
      font-weight: 400;
    }

    .warning {
      color: var(--color-warning);
    }

    .verification {
      padding: var(--gap-s) var(--gap-m);
      border: var(--border-thickness-xxs) solid var(--color-border);
      border-radius: var(--radius-control);

      &.is-failed {
        border-color: var(--color-danger);
        color: var(--color-danger);
      }
    }

    .error {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--gap-m);
      color: var(--color-danger);
    }

    .status {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--gap-s);
    }

    .badge {
      padding: var(--ni-2) var(--ni-10);
      border: var(--border-thickness-xxs) solid currentcolor;
      border-radius: var(--radius-control);
      font-size: var(--ni-12);
      font-weight: 600;

      &[data-status="active"] {
        color: var(--color-success);
      }

      &[data-status="unverified"] {
        color: var(--color-warning);
      }

      &[data-status="paused"] {
        color: var(--color-muted);
      }

      &[data-status="disabled"],
      &[data-status="disabled_by_admin"] {
        color: var(--color-danger);
      }
    }

    .form {
      display: grid;
      gap: var(--gap-m);
    }

    .field {
      display: grid;
      gap: var(--ni-8);
    }

    .field-label {
      font-size: var(--ni-14);
      font-weight: 600;
    }

    .field-error {
      color: var(--color-danger);
      font-size: var(--ni-12);
    }

    .input,
    .select {
      inline-size: 100%;
      padding: var(--ni-10);
      border: var(--border-thickness-xxs) solid var(--color-border);
      border-radius: var(--radius-control);
      background: var(--color-canvas);
      color: var(--color-foreground);
      font: inherit;
      font-size: var(--ni-14);
    }

    .select {
      padding-inline-end: var(--ni-30);
      cursor: pointer;
    }

    .select-control {
      position: relative;
      flex: 1;
      min-inline-size: 0;

      &::after {
        position: absolute;
        inset-block-start: 50%;
        inset-inline-end: var(--ni-12);
        transform: translateY(-50%);

        @include caret.base;

        pointer-events: none;
      }
    }

    .test,
    .confirm {
      display: grid;
      gap: var(--gap-s);
    }

    .test-row {
      display: flex;
      align-items: center;
      gap: var(--gap-s);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ni-10);
    }

    .action {
      @include action.base;
    }

    .primary {
      @include action.primary;
    }

    .danger {
      color: var(--color-danger);
    }

    .facts code,
    .hint code {
      font-size: inherit;
    }

    @media (max-width: 700px) {
      padding: var(--ni-20);

      .test-row {
        flex-wrap: wrap;
      }
    }
  }
</style>
