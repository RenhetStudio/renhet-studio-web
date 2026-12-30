<script lang="ts">
  import { onMount } from "svelte";
  import { showToast } from "$lib/toast.svelte";

  let {
    siteKey,
    action = "contact",
    errorMessage = "The security check could not load. Reload this page and try again.",
    onverified,
  }: {
    siteKey: string;
    action?: "contact" | "careers" | "newsletter";
    errorMessage?: string;
    onverified: (verified: boolean) => void;
  } = $props();

  let container: HTMLDivElement;

  interface Turnstile {
    render: (element: HTMLElement, options: Record<string, unknown>) => string;
    remove: (id: string) => void;
  }

  onMount(() => {
    const browser = window as Window & { turnstile?: Turnstile };
    let widgetId: string | undefined;
    let disposed = false;
    let failed = false;
    const onError = () => {
      if (disposed) return;
      if (!failed) showToast(errorMessage, false);
      failed = true;
      onverified(false);
    };
    const render = () => {
      if (disposed || !browser.turnstile || widgetId !== undefined) return;
      try {
        widgetId = browser.turnstile.render(container, {
          sitekey: siteKey,
          action,
          theme: "light",
          size: "flexible",
          callback: () => {
            failed = false;
            onverified(true);
          },
          "expired-callback": () => onverified(false),
          "error-callback": onError,
          "timeout-callback": onError,
        });
      } catch {
        onError();
      }
    };
    let script = document.querySelector<HTMLScriptElement>(
      "script[data-turnstile-script]",
    );
    if (!script) {
      script = document.createElement("script");
      script.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.dataset.turnstileScript = "true";
      document.head.append(script);
    }
    script.addEventListener("load", render);
    script.addEventListener("error", onError);
    render();
    const timeout = window.setTimeout(() => {
      if (widgetId === undefined) onError();
    }, 15000);

    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      script.removeEventListener("load", render);
      script.removeEventListener("error", onError);
      if (widgetId !== undefined) browser.turnstile?.remove(widgetId);
    };
  });
</script>

<div class="min-h-[65px] w-full" bind:this={container}></div>
