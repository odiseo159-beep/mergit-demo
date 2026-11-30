import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDeadline } from "../src/format-deadline.js";

test("formats the receipt example in UTC", () => {
  assert.equal(formatDeadline(1796447642), "Dec 5, 2026, 05:14 UTC");
});

test("pads hours and minutes, keeps day unpadded", () => {
  assert.equal(formatDeadline(0), "Jan 1, 1970, 00:00 UTC");
  assert.equal(formatDeadline(60), "Jan 1, 1970, 00:01 UTC");
  assert.equal(formatDeadline(3600 + 5 * 60), "Jan 1, 1970, 01:05 UTC");
});

test("accepts a bigint like the chain returns", () => {
  assert.equal(formatDeadline(1796447642n), "Dec 5, 2026, 05:14 UTC");
  assert.equal(formatDeadline(0n), "Jan 1, 1970, 00:00 UTC");
});

test("rejects what is not a number or a bigint", () => {
  assert.throws(() => formatDeadline("1796447642"), TypeError);
  assert.throws(() => formatDeadline(null), TypeError);
  assert.throws(() => formatDeadline(undefined), TypeError);
  assert.throws(() => formatDeadline({}), TypeError);
});

test("rejects negative or non-whole values", () => {
  assert.throws(() => formatDeadline(-1), RangeError);
  assert.throws(() => formatDeadline(-1n), RangeError);
  assert.throws(() => formatDeadline(1.5), RangeError);
  assert.throws(() => formatDeadline(NaN), RangeError);
});
