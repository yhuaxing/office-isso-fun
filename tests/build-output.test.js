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
