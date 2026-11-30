import { test } from "node:test";
import assert from "node:assert/strict";
import { deadlineFrom } from "../src/deadline.js";

test("deadlineFrom calculates 14 days from 1700000000 correctly as bigint", () => {
  const result = deadlineFrom(14, 1700000000);
  assert.equal(result, 1701209600n);
  assert.equal(typeof result, "bigint");
});

test("deadlineFrom supports lower limit of 1 day and upper limit of 365 days", () => {
  assert.equal(deadlineFrom(1, 1000), 1000n + 86400n);
  assert.equal(deadlineFrom(365, 0), 365n * 86400n);
});

test("deadlineFrom supports nowSeconds as 0 and as bigint", () => {
  assert.equal(deadlineFrom(1, 0), 86400n);
  assert.equal(deadlineFrom(10, 100n), 100n + 10n * 86400n);
});

test("deadlineFrom throws RangeError for days outside [1, 365] or non-integer", () => {
  assert.throws(() => deadlineFrom(0, 1000), RangeError);
  assert.throws(() => deadlineFrom(-1, 1000), RangeError);
  assert.throws(() => deadlineFrom(366, 1000), RangeError);
  assert.throws(() => deadlineFrom(14.5, 1000), RangeError);
  assert.throws(() => deadlineFrom("14", 1000), RangeError);
  assert.throws(() => deadlineFrom(null, 1000), RangeError);
  assert.throws(() => deadlineFrom(undefined, 1000), RangeError);
});

test("deadlineFrom throws RangeError for negative or non-integer nowSeconds", () => {
  assert.throws(() => deadlineFrom(14, -1), RangeError);
  assert.throws(() => deadlineFrom(14, -1n), RangeError);
  assert.throws(() => deadlineFrom(14, 1.5), RangeError);
  assert.throws(() => deadlineFrom(14, "1700000000"), RangeError);
  assert.throws(() => deadlineFrom(14, null), RangeError);
  assert.throws(() => deadlineFrom(14, undefined), RangeError);
  assert.throws(() => deadlineFrom(14, NaN), RangeError);
});
