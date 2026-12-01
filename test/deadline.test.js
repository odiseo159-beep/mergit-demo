import { test } from "node:test";
import assert from "node:assert/strict";
import { deadlineFrom } from "../src/deadline.js";

test("deadlineFrom calculates correct deadline", () => {
  assert.equal(deadlineFrom(14, 1700000000), 1701209600n);
});

test("deadlineFrom respects lower and upper bounds", () => {
  // lower bound
  assert.equal(deadlineFrom(1, 0), 86_400n);
  // upper bound
  assert.equal(deadlineFrom(365, 0), 31_536_000n);
});

test("deadlineFrom rejects invalid days", () => {
  const badDays = [0, -1, 366, 0.5, "10", null, undefined];
  for (const d of badDays) {
    assert.throws(() => deadlineFrom(d, 0), RangeError);
  }
});

test("deadlineFrom rejects invalid nowSeconds", () => {
  const badNow = [-1, 1.5, "100", null, undefined];
  for (const n of badNow) {
    assert.throws(() => deadlineFrom(10, n), RangeError);
  }
});