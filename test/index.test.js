import { test } from "node:test";
import assert from "node:assert/strict";
import * as pkg from "../src/index.js";
import { split, grossFor, MAX_FEE_BPS, BPS_DENOMINATOR } from "../src/split.js";

test("src/index.js exports exactly split, grossFor, MAX_FEE_BPS and BPS_DENOMINATOR", () => {
  const exportedKeys = Object.keys(pkg).sort();
  const expectedKeys = ["BPS_DENOMINATOR", "MAX_FEE_BPS", "grossFor", "split"].sort();

  assert.deepEqual(exportedKeys, expectedKeys);
  assert.equal(pkg.split, split);
  assert.equal(pkg.grossFor, grossFor);
  assert.equal(pkg.MAX_FEE_BPS, MAX_FEE_BPS);
  assert.equal(pkg.BPS_DENOMINATOR, BPS_DENOMINATOR);
});
