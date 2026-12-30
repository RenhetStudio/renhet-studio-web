import { dev } from "$app/environment";
import { env } from "$env/dynamic/private";

export type TurnstileAction = "contact" | "careers" | "newsletter";

export type TurnstileVerifyResult =
  | { ok: true }
  | { ok: false; reason: "invalid" | "unavailable" };

export function isTurnstileConfigured(): boolean {
  return Boolean(env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY);
}

export function getTurnstileSiteKey(): string {
  return env.TURNSTILE_SITE_KEY ?? "";
}

export function isNewsletterTurnstileConfigured(): boolean {
  return Boolean(
    env.TURNSTILE_NEWSLETTER_SITE_KEY && env.TURNSTILE_NEWSLETTER_SECRET_KEY,
  );
}

export function getNewsletterTurnstileSiteKey(): string {
  return isNewsletterTurnstileConfigured()
    ? (env.TURNSTILE_NEWSLETTER_SITE_KEY ?? "")
    : "";
}

export async function verifyTurnstileToken({
  token,
  expectedAction,
  expectedHostname,
}: {
  token: FormDataEntryValue | string | null | undefined;
  expectedAction: TurnstileAction;
  expectedHostname: string;
}): Promise<TurnstileVerifyResult> {
  const secretKey =
    expectedAction === "newsletter"
      ? env.TURNSTILE_NEWSLETTER_SECRET_KEY
      : env.TURNSTILE_SECRET_KEY;

  if (!secretKey) {
    return { ok: false, reason: "unavailable" };
  }
  if (typeof token !== "string" || !token || token.length > 2048) {
    return { ok: false, reason: "invalid" };
  }

  try {
    const verification = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret: secretKey,
          response: token,
        }),
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!verification.ok) {
      return { ok: false, reason: "unavailable" };
    }
    const result = (await verification.json()) as {
      success?: boolean;
      action?: string;
      hostname?: string;
    };
    const developmentTest =
      dev && secretKey === "1x0000000000000000000000000000000AA";
    if (
      result.success !== true ||
      (!developmentTest &&
        (result.action !== expectedAction ||
          result.hostname !== expectedHostname))
    ) {
      return { ok: false, reason: "invalid" };
    }
    return { ok: true };
  } catch (error) {
    console.error(
      "Turnstile verification failed",
      error instanceof Error ? error.name : "UnknownError",
    );
    return { ok: false, reason: "unavailable" };
  }
}
