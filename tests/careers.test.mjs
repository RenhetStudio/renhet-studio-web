import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createServer } from "vite";

// All provider requests are intercepted.
process.env.GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/test-deployment/exec";
process.env.GOOGLE_APPS_SCRIPT_SECRET = "test-apps-script-secret";
process.env.TURNSTILE_SITE_KEY = "test-careers-site-key";
process.env.TURNSTILE_SECRET_KEY = "test-careers-secret-key";

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
after(() => server.close());

const { actions, load } = await server.ssrLoadModule("/src/routes/careers/+page.server.ts");
const originalFetch = globalThis.fetch;
after(() => { globalThis.fetch = originalFetch; });

const valid = {
  positionId: "open-application",
  name: "Alex Doe",
  email: "alex@example.com",
  location: "Madrid, CET",
  portfolioUrl: "https://example.com/portfolio",
  linkedinUrl: "",
  resumeUrl: "",
  message: "I love building expressive indie games and collaborating with small teams.",
  consent: "on",
  website: "",
  "cf-turnstile-response": "test-token",
};

function submit(overrides = {}, headers = {}) {
  return actions.default({
    request: new Request("https://www.renhetstudio.com/careers", {
      method: "POST",
      headers,
      body: new URLSearchParams({ ...valid, ...overrides }),
    }),
    url: new URL("https://www.renhetstudio.com/careers"),
    setHeaders: (responseHeaders) => assert.equal(responseHeaders["Cache-Control"], "private, no-store"),
  });
}

test("invalid fields, oversized payload, honeypot and missing token never reach providers", async () => {
  globalThis.fetch = () => { throw new Error("Unexpected provider request"); };
  assert.equal((await submit({ name: "A", email: "invalid", message: "short" })).status, 400);
  assert.equal((await submit({ website: "bot.example" })).status, "success");
  assert.equal((await submit({}, { "content-length": "33000" })).status, 413);
  assert.equal((await submit({ "cf-turnstile-response": "" })).status, 400);
});

test("Turnstile must validate success, hostname and careers action before Google Apps Script", async () => {
  for (const result of [
    { success: false },
    { success: true, hostname: "evil.example", action: "careers" },
    { success: true, hostname: "www.renhetstudio.com", action: "contact" },
  ]) {
    globalThis.fetch = async (url) => {
      assert.match(String(url), /siteverify$/);
      return Response.json(result);
    };
    assert.equal((await submit()).status, 400);
  }
});

test("verified submission calls siteverify then appends application to Google Apps Script", async () => {
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push({ url: String(url), ...options });
    if (String(url).includes("siteverify")) {
      return Response.json({ success: true, hostname: "www.renhetstudio.com", action: "careers" });
    }
    return Response.json({ ok: true });
  };
  const result = await submit();
  assert.equal(result.status, "success");
  assert.equal(requests.length, 2);
  assert.match(requests[0].url, /siteverify$/);
  assert.equal(requests[1].url, process.env.GOOGLE_APPS_SCRIPT_URL);
  const payload = JSON.parse(requests[1].body);
  assert.equal(payload.secret, process.env.GOOGLE_APPS_SCRIPT_SECRET);
  assert.equal(payload.application.email, valid.email);
  assert.equal(payload.application.positionTitle, "Open application");
  assert.equal("cf-turnstile-response" in payload.application, false);
});

test("Turnstile or Apps Script failures return 503", async () => {
  globalThis.fetch = async () => new Response("Unavailable", { status: 503 });
  assert.equal((await submit()).status, 503);

  globalThis.fetch = async (url) => String(url).includes("siteverify")
    ? Response.json({ success: true, hostname: "www.renhetstudio.com", action: "careers" })
    : new Response("Rejected", { status: 500 });
  assert.equal((await submit()).status, 503);
});

test("load exposes Turnstile availability and keeps public CDN caching for anonymous visitors", async () => {
  globalThis.fetch = async () => Response.json({ positions: [] });
  let headers;
  const data = await load({
    url: new URL("https://www.renhetstudio.com/careers?role=open-application"),
    setHeaders: (value) => { headers = value; },
    cookies: { getAll: () => [] },
  });
  assert.equal(headers["Cache-Control"], "public, max-age=0, s-maxage=300, stale-while-revalidate=86400");
  assert.equal(data.applicationsAvailable, true);
  assert.equal(data.turnstileSiteKey, "test-careers-site-key");
  assert.equal(data.requestedRole, "open-application");
  assert.deepEqual(await data.positions, []);
});
