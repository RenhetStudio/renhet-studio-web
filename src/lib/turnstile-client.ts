interface TurnstileApi {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
}

const SCRIPT_SELECTOR = "script[data-turnstile-script]";
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const TIMEOUT_MS = 12_000;

function ensureTurnstileScript(): HTMLScriptElement | null {
  if (typeof document === "undefined") return null;
  let script = document.querySelector<HTMLScriptElement>(SCRIPT_SELECTOR);
  if (!script) {
    script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.dataset.turnstileScript = "true";
    document.head.append(script);
  }
  return script;
}

export function preloadTurnstileScript(): void {
  if (typeof window === "undefined") return;
  const browser = window as Window & { turnstile?: TurnstileApi };
  if (browser.turnstile) return;
  ensureTurnstileScript();
}

export function loadTurnstileScript(signal?: AbortSignal): Promise<TurnstileApi> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Turnstile is only available in the browser."));
  }
  const browser = window as Window & { turnstile?: TurnstileApi };
  if (browser.turnstile) return Promise.resolve(browser.turnstile);
  if (signal?.aborted) {
    return Promise.reject(signal.reason ?? new DOMException("Aborted", "AbortError"));
  }

  const script = ensureTurnstileScript();
  if (!script) {
    return Promise.reject(new Error("Turnstile script could not be created."));
  }

  return new Promise<TurnstileApi>((resolve, reject) => {
    let settled = false;

    const cleanup = () => {
      window.clearTimeout(timeout);
      script.removeEventListener("load", onLoad);
      script.removeEventListener("error", onError);
      signal?.removeEventListener("abort", onAbort);
    };

    const fail = (error: unknown) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(error);
    };

    const onLoad = () => {
      if (settled) return;
      if (browser.turnstile) {
        settled = true;
        cleanup();
        resolve(browser.turnstile);
      } else {
        fail(new Error("Turnstile API did not initialize."));
      }
    };

    const onError = () => {
      script.remove();
      fail(new Error("Turnstile script failed to load."));
    };

    const onAbort = () => {
      fail(signal?.reason ?? new DOMException("Aborted", "AbortError"));
    };

    const timeout = window.setTimeout(() => {
      fail(new Error("Turnstile script timed out."));
    }, TIMEOUT_MS);

    script.addEventListener("load", onLoad);
    script.addEventListener("error", onError);
    signal?.addEventListener("abort", onAbort, { once: true });

    if (browser.turnstile) {
      onLoad();
    }
  });
}

export async function executeInvisibleTurnstile({
  container,
  siteKey,
  action,
  signal,
}: {
  container: HTMLElement;
  siteKey: string;
  action: "newsletter";
  signal?: AbortSignal;
}): Promise<string> {
  const turnstile = await loadTurnstileScript(signal);
  if (signal?.aborted) {
    throw signal.reason ?? new DOMException("Aborted", "AbortError");
  }

  return new Promise<string>((resolve, reject) => {
    let widgetId: string | undefined;
    let settled = false;

    const cleanup = () => {
      window.clearTimeout(timeout);
      signal?.removeEventListener("abort", onAbort);
      if (widgetId !== undefined) {
        try {
          turnstile.remove(widgetId);
        } catch {
          // Ignore teardown errors if the widget was already removed.
        }
        widgetId = undefined;
      }
    };

    const finishResolve = (token: string) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(token);
    };

    const finishReject = (error: unknown) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(error);
    };

    const onAbort = () => {
      finishReject(signal?.reason ?? new DOMException("Aborted", "AbortError"));
    };

    const timeout = window.setTimeout(() => {
      finishReject(new Error("Turnstile verification timed out."));
    }, TIMEOUT_MS);

    signal?.addEventListener("abort", onAbort, { once: true });

    try {
      widgetId = turnstile.render(container, {
        sitekey: siteKey,
        action,
        callback: (token: string) => {
          if (typeof token === "string" && token.length > 0) {
            finishResolve(token);
          } else {
            finishReject(new Error("Turnstile returned an empty token."));
          }
        },
        "error-callback": () => finishReject(new Error("Turnstile verification failed.")),
        "expired-callback": () => finishReject(new Error("Turnstile verification expired.")),
        "timeout-callback": () => finishReject(new Error("Turnstile verification timed out.")),
      });
    } catch (error) {
      finishReject(error);
    }
  });
}
