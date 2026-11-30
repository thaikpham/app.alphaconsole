import { test } from "node:test";
import assert from "node:assert/strict";
import { usbHint } from "../src/write/usbHint.ts";

const massStorage = { mode: "mass-storage" as const };
const ptp = { mode: "ptp" as const };
const unknown = { mode: "unknown" as const };

test("write: camera in PTP asks to turn PC Remote off", () => {
  assert.equal(usbHint(ptp), "ptpOff");
});

test("write: unplugged right after PTP asks for the cable to be plugged in again", () => {
  assert.equal(usbHint(null, true), "replug");
});

test("write: unplugged without a PTP drop shows no hint", () => {
  assert.equal(usbHint(null), null);
});

test("write: mass-storage, unknown and checking show no hint", () => {
  assert.equal(usbHint(massStorage), null);
  assert.equal(usbHint(massStorage, true), null);
  assert.equal(usbHint(unknown), null);
  assert.equal(usbHint("checking"), null);
});
