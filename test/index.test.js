import { test } from "node:test";
import assert from "node:assert/strict";
import * as entry from "../src/index.js";

test("the entry point exports exactly the four payout names", () => {
  assert.deepEqual(Object.keys(entry).sort(), [
    "BPS_DENOMINATOR",
    "MAX_FEE_BPS",
    "grossFor",
    "split",
  ]);
});

test("the re-exported functions are the real ones", () => {
  assert.equal(entry.split(1_000n, 150).fee, 15n);
  assert.equal(entry.grossFor(1_000n, 0), 1_000n);
  assert.equal(entry.MAX_FEE_BPS, 500);
  assert.equal(entry.BPS_DENOMINATOR, 10_000);
});
