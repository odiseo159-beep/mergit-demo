import { test } from "node:test";
import assert from "node:assert/strict";
import { deadlineFrom } from "../src/deadline.js";

test("deadlineFrom calculates correct deadline in seconds", () => {
  assert.equal(deadlineFrom(14, 1700000000), 1701209600n);
  assert.equal(deadlineFrom(1, 0), 86400n);
  assert.equal(deadlineFrom(365, 100), 100n + 365n * 86400n);
});

test("deadlineFrom validates days limits and types", () => {
  assert.throws(() => deadlineFrom(0, 1700000000), RangeError);
  assert.throws(() => deadlineFrom(366, 1700000000), RangeError);
  assert.throws(() => deadlineFrom(-1, 1700000000), RangeError);
  assert.throws(() => deadlineFrom(1.5, 1700000000), RangeError);
  assert.throws(() => deadlineFrom("14", 1700000000), RangeError);
  assert.throws(() => deadlineFrom(null, 1700000000), RangeError);
});

test("deadlineFrom validates nowSeconds non-negative integer", () => {
  assert.throws(() => deadlineFrom(14, -1), RangeError);
  assert.throws(() => deadlineFrom(14, 1.5), RangeError);
  assert.throws(() => deadlineFrom(14, "1700000000"), RangeError);
  assert.throws(() => deadlineFrom(14, null), RangeError);
});
