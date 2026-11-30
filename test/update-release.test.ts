import { test } from "node:test";
import assert from "node:assert/strict";
import { newerRelease, parseRelease } from "../src/update/release.ts";

const site = {
  android: { version: "0.9.7", versionCode: 15, file: "https://example.invalid/a.apk", size: 1 },
  ios: { status: "web-beta" },
};

test("parseRelease reads the android block", () => {
  assert.deepEqual(parseRelease(site), { version: "0.9.7", versionCode: 15 });
});

test("parseRelease rejects missing or malformed data", () => {
  assert.equal(parseRelease(null), null);
  assert.equal(parseRelease("x"), null);
  assert.equal(parseRelease({}), null);
  assert.equal(parseRelease({ android: { version: "1.0" } }), null);
  assert.equal(parseRelease({ android: { version: "", versionCode: 3 } }), null);
  assert.equal(parseRelease({ android: { version: "1.0", versionCode: "15" } }), null);
  assert.equal(parseRelease({ android: { version: "1.0", versionCode: 1.5 } }), null);
});

test("newerRelease shows only a higher versionCode", () => {
  const r = { version: "0.9.7", versionCode: 15 };
  assert.deepEqual(newerRelease(r, 14), r);
  assert.equal(newerRelease(r, 15), null);
  assert.equal(newerRelease(r, 16), null);
});

test("newerRelease shows nothing without a release or an installed code", () => {
  assert.equal(newerRelease(null, 14), null);
  assert.equal(newerRelease({ version: "0.9.7", versionCode: 15 }, undefined), null);
  assert.equal(newerRelease({ version: "0.9.7", versionCode: 15 }, null), null);
});
