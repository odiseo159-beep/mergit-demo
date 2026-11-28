import { test } from "node:test";
import assert from "node:assert/strict";
import * as mod from "../src/index.js";

test("src/index.js exports exactly split, grossFor, MAX_FEE_BPS, BPS_DENOMINATOR", () => {
  const exportedKeys = Object.keys(mod).sort();
  const expectedKeys = ["BPS_DENOMINATOR", "MAX_FEE_BPS", "grossFor", "split"].sort();
  assert.deepEqual(exportedKeys, expectedKeys);
  assert.equal(typeof mod.split, "function");
  assert.equal(typeof mod.grossFor, "function");
  assert.equal(typeof mod.MAX_FEE_BPS, "number");
  assert.equal(typeof mod.BPS_DENOMINATOR, "number");
});
