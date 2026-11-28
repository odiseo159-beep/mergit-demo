import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDeadline } from "../src/format-deadline.js";

test("formatDeadline formats timestamp into UTC string with two-digit hours and minutes", () => {
  assert.equal(formatDeadline(1796447642), "Dec 5, 2026, 05:14 UTC");
  assert.equal(formatDeadline(1796447642n), "Dec 5, 2026, 05:14 UTC");
  assert.equal(formatDeadline(0), "Jan 1, 1970, 00:00 UTC");
});

test("formatDeadline validates input types and non-negative whole numbers", () => {
  assert.throws(() => formatDeadline("1796447642"), TypeError);
  assert.throws(() => formatDeadline(null), TypeError);
  assert.throws(() => formatDeadline(undefined), TypeError);
  assert.throws(() => formatDeadline({}), TypeError);

  assert.throws(() => formatDeadline(-1), RangeError);
  assert.throws(() => formatDeadline(-1n), RangeError);
  assert.throws(() => formatDeadline(1.5), RangeError);
});
