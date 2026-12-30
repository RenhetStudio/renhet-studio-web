import { fail } from "@sveltejs/kit";
import { appendApplication, getPublishedPositions } from "$lib/careers/google-sheets";
import { applicationSchema } from "$lib/careers/validation";
import type { CareerPosition } from "$lib/careers/types";
import {
  getTurnstileSiteKey,
  isTurnstileConfigured,
  verifyTurnstileToken,
} from "$lib/server/turnstile";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ url, setHeaders, cookies }) => {
  const hasAuthCookie = cookies
    .getAll()
    .some((c) => c.name.startsWith("sb-") && c.name.includes("-auth-token"));

  if (!hasAuthCookie) {
    setHeaders({ "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" });
  }
  const positions = getPublishedPositions().catch((error): CareerPosition[] => {
    console.error("Career positions could not be loaded", error);
    return [];
  });
  return {
    positions,
    requestedRole: url.searchParams.get("role") ?? "open-application",
    applicationsAvailable: isTurnstileConfigured(),
    turnstileSiteKey: getTurnstileSiteKey(),
  };
};

export const actions = {
  default: async ({ request, url, setHeaders }) => {
    setHeaders({ "Cache-Control": "private, no-store" });
    if (Number(request.headers.get("content-length")) > 32_000) {
      return fail(413, { status: "error", message: "Your application is too long.", errors: undefined });
    }
    const formData = await request.formData();
    if (typeof formData.get("website") === "string" && formData.get("website")) {
      return { status: "success", message: "Application received. Thanks for taking the time to introduce yourself.", errors: undefined };
    }
    const parsed = applicationSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return fail(400, { status: "error", message: parsed.error.issues[0]?.message ?? "Please check your details and try again.", errors: parsed.error.flatten().fieldErrors });
    const unavailable = () => fail(503, { status: "error", message: "Applications are temporarily unavailable. Please try again in a little while.", errors: undefined });
    if (!isTurnstileConfigured()) return unavailable();

    const verification = await verifyTurnstileToken({
      token: formData.get("cf-turnstile-response"),
      expectedAction: "careers",
      expectedHostname: url.hostname,
    });
    if (!verification.ok) {
      if (verification.reason === "unavailable") return unavailable();
      return fail(400, { status: "error", message: "Please complete the security check and try again.", errors: undefined });
    }

    try {
      const positions = parsed.data.positionId === "open-application" ? [] : await getPublishedPositions();
      const selected = positions.find((position) => position.slug === parsed.data.positionId);
      if (!selected && parsed.data.positionId !== "open-application") return fail(400, { status: "error", message: "That position is no longer accepting applications. Choose another role.", errors: undefined });
      await appendApplication({ ...parsed.data, positionTitle: selected?.title ?? "Open application" });
      return { status: "success", message: "Application received. Thanks for taking the time to introduce yourself.", errors: undefined };
    } catch (error) {
      console.error("Career application submission failed", error);
      return unavailable();
    }
  },
} satisfies Actions;
