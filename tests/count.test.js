import test from "node:test";
import assert from "node:assert/strict";
import { count } from "../src/lib/count.js";

test("counts each stage once, omits cookies and referrer, and respects opt-outs", async t => {
  const requests = [];
  globalThis.location = { origin: "https://office.isso.fun" };
  t.mock.method(globalThis, "fetch", async (url, options) => {
    requests.push({ url, options });
    throw new Error("Offline");
  });
  for (const key of ["doNotTrack", "globalPrivacyControl", "webdriver"]) {
    navigator[key] = key === "doNotTrack" ? "1" : true;
    count("word-counter", "view");
    delete navigator[key];
  }
  assert.equal(requests.length, 0);
  for (let i = 0; i < 10; i++) count("word-counter", "start");
  assert.equal(requests.length, 1);
  assert.equal(requests[0].url, "https://isso.fun/api/count");
  assert.equal(requests[0].options.body, "word-counter:start");
  assert.equal(requests[0].options.credentials, "omit");
  assert.equal(requests[0].options.referrerPolicy, "no-referrer");
  delete globalThis.location;
});
