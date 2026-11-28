import test from "node:test";
import assert from "node:assert/strict";
import { formatDeadline } from "../src/format-deadline.js";
test("formats unix seconds in UTC", () => {
  assert.equal(formatDeadline(1796447642), "Dec 5, 2026, 05:14 UTC");
  assert.equal(formatDeadline(1796447642n), "Dec 5, 2026, 05:14 UTC");
});
test("throws TypeError on non-number/bigint", () => {
  assert.throws(() => formatDeadline("1796447642"), TypeError);
});
test("throws RangeError on negative or invalid range", () => {
  assert.throws(() => formatDeadline(-1), RangeError);
});
