<script lang="ts">
  import { onMount } from "svelte";
  import { formatDateTime } from "./formatDateTime.ts";
  import { revealWebhookSecret } from "./revealWebhookSecret.ts";
  import { rollWebhookSecret } from "./rollWebhookSecret.ts";

  const { slot, appId }: { slot: number; appId: number } = $props();

  let secret = $state<string | null>(null);
  let previousExpiresAt = $state<string | null>(null);
  let confirmingRoll = $state(false);
  let busy = $state(false);
  let error = $state("");
  let notice = $state("");
  let alive = true;

  onMount(() => () => {
    alive = false;
  });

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

  function reveal() {
    void run(async () => {
      const revealed = await revealWebhookSecret({ slot, appId });
      if (alive) secret = revealed;
    }, "Could not read the signing secret.");
  }

  function hide() {
    secret = null;
    previousExpiresAt = null;
  }

  function roll() {
    void run(async () => {
      const rolled = await rollWebhookSecret({ slot, appId });
      if (!alive) return;
      secret = rolled.secret;
      previousExpiresAt = rolled.previous_secret_expires_at;
      confirmingRoll = false;
    }, "Could not roll the signing secret.");
  }

  async function copy() {
    if (secret === null) return;
    try {
      await navigator.clipboard.writeText(secret);
      if (alive) notice = "Signing secret copied.";
    } catch {
      if (alive) error = "Could not copy. Select and copy the value manually.";
    }
  }
</script>

<div class="trakt-webhook-secret">
  <h3 class="label">Signing secret</h3>
  <p class="muted">
    Use it to check the signature of every event you receive. Keep it on your
    server.
  </p>
  <div class="secret-row">
    <code class="secret-value">{secret ?? "••••••••••••••••••••••••"}</code>
    <div class="actions">
      {#if secret === null}<button
          class="action"
          disabled={busy}
          aria-label="Reveal signing secret"
          onclick={reveal}>Reveal</button
        >{:else}<button
          class="action"
          disabled={busy}
          aria-label="Hide signing secret"
          onclick={hide}>Hide</button
        ><button class="action" aria-label="Copy signing secret" onclick={copy}
          >Copy</button
        >{/if}
    </div>
  </div>

  {#if previousExpiresAt}<p class="muted" role="status">
      The previous secret keeps working until {formatDateTime(
        previousExpiresAt,
      )}.
    </p>{/if}
  {#if notice}<p class="muted" role="status">{notice}</p>{/if}
  {#if error}<p class="error" role="alert">{error}</p>{/if}

  {#if confirmingRoll}<div class="confirm">
      <p class="muted">
        Roll the signing secret? The old secret keeps working for 24 hours, so
        you can switch your server over without missing events.
      </p>
      <div class="actions">
        <button class="action danger" disabled={busy} onclick={roll}
          >{busy ? "Rolling…" : "Roll secret"}</button
        ><button
          class="action"
          disabled={busy}
          onclick={() => (confirmingRoll = false)}>Cancel</button
        >
      </div>
    </div>{:else}<div class="actions">
      <button class="action" onclick={() => (confirmingRoll = true)}
        >Roll secret</button
      >
    </div>{/if}
</div>

<style lang="scss">
  @use "../../../style/action-button" as action;

  .trakt-webhook-secret {
    display: grid;
    gap: var(--gap-s);

    .label {
      margin: 0;
      font-size: var(--ni-14);
      font-weight: 600;
    }

    .muted,
    .error {
      margin: 0;
      font-size: var(--ni-14);
      line-height: 1.6;
    }

    .muted {
      color: var(--color-muted);
    }

    .error {
      color: var(--color-danger);
    }

    .secret-row {
      display: flex;
      align-items: center;
      gap: var(--gap-s);
    }

    .secret-value {
      flex: 1;
      min-inline-size: 0;
      font-size: var(--ni-12);
      line-height: 1.8;
      overflow-wrap: anywhere;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ni-10);
    }

    .action {
      @include action.base;
    }

    .danger {
      color: var(--color-danger);
    }

    .confirm {
      display: grid;
      gap: var(--gap-s);
    }

    @media (max-width: 700px) {
      .secret-row {
        flex-wrap: wrap;
      }
    }
  }
</style>
