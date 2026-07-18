import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders all ten labeled sections and the reference content", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Proxima Section Menu<\/title>/i);
  assert.match(html, /Section One/);
  assert.match(html, /fixed section rail shift together/);
  assert.match(html, /proxima-circle-color-fill\.png/);
  assert.match(html, />Home</);
  assert.match(html, />Coaching</);
  assert.match(html, />The Proxima Way</);
  assert.match(html, />Stories</);
  assert.match(html, />About</);
  assert.match(html, />Support \/ Give</);
  assert.match(html, />Start a conversation</);

  for (let index = 1; index <= 10; index += 1) {
    assert.match(html, new RegExp(`id="section-${index}"`));
    assert.match(html, new RegExp(`Section ${index}`));
  }

  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("preserves the scrolling rail and menu-shift behavior", async () => {
  const [page, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /window\.innerHeight \* 0\.36/);
  assert.match(page, /scrollIntoView/);
  assert.match(page, /leftMarkHidden/);
  assert.match(css, /\.page-section\s*\{[^}]*min-height:\s*100vh/s);
  assert.match(css, /\.site-shell--menu-open \.site-frame/);
  assert.match(css, /\.site-header__section-label\s*\{[^}]*margin-top:\s*auto/s);
  assert.match(css, /cubic-bezier\(0\.79, 0\.14, 0\.15, 0\.86\)/);
});
