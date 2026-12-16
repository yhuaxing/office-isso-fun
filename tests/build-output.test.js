import { tools } from "../src/data/tools.js";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("built tool pages include a client script for interactive behavior", () => {
  const html = readFileSync(new URL("../dist/word-counter/index.html", import.meta.url), "utf8");

  assert.doesNotMatch(
    html,
    /<script type="module" src="data:text\/javascript/i,
    "expected tool script to be emitted as a normal bundled asset, not a data URL"
  );

  assert.match(html, /<script type="module"(?: src="[^"]+")?>/);
});

test("map covers every text tool and omits the error document", () => {
  const read = name => readFileSync(new URL("../dist/" + name, import.meta.url), "utf8");
  const map = read("sitemap-0.xml");
  for (const tool of tools) assert.ok(map.includes("<loc>https://office.isso.fun/" + tool.slug + "/</loc>"));
  assert.doesNotMatch(map, /\/404/);
  assert.match(read("404.html"), /noindex/);
  assert.match(read("robots.txt"), /Sitemap: https:\/\/office.isso.fun\/sitemap\.xml/);
  assert.equal(read("sitemap.xml"), map);
  assert.match(read("sitemap-index.xml"), /sitemap-0.xml/);
});
