import test from "node:test";
import assert from "node:assert/strict";
import { deadlineFrom } from "../src/deadline.js";

test("calculates deadline correctly", () => {
  assert.equal(deadlineFrom(14, 1700000000), 1701209600n);
});

test("accepts minimum days", () => {
  assert.equal(deadlineFrom(1, 100), 86500n);
});

test("accepts maximum days", () => {
  assert.equal(deadlineFrom(365, 100), 31536100n);
});

test("rejects invalid days", () => {
  assert.throws(() => deadlineFrom(0, 100), RangeError);
  assert.throws(() => deadlineFrom(366, 100), RangeError);
  assert.throws(() => deadlineFrom(1.5, 100), RangeError);
});

test("rejects invalid timestamps", () => {
  assert.throws(() => deadlineFrom(1, -1), RangeError);
  assert.throws(() => deadlineFrom(1, 1.5), RangeError);
});
