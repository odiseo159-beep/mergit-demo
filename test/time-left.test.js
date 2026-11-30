import { test } from "node:test";
import assert from "node:assert/strict";
import { timeLeft } from "../src/time-left.js";

test("timeLeft formats days and hours", () => {
  assert.equal(timeLeft(90061, 0), "1d 1h");
  assert.equal(timeLeft(86400 * 2 + 3600 * 5, 0), "2d 5h");
});

test("timeLeft formats hours and minutes", () => {
  assert.equal(timeLeft(3600, 0), "1h 0m");
  assert.equal(timeLeft(7200 + 120, 0), "2h 2m");
});

test("timeLeft formats minutes and sub-minute", () => {
  assert.equal(timeLeft(150, 0), "2m");
  assert.equal(timeLeft(60, 0), "1m");
  assert.equal(timeLeft(5, 5), "<1m");
  assert.equal(timeLeft(59, 0), "<1m");
});

test("timeLeft returns expired past deadline", () => {
  assert.equal(timeLeft(5, 6), "expired");
  assert.equal(timeLeft(0, 1), "expired");
});

test("timeLeft throws RangeError on negative or non-integer arguments", () => {
  assert.throws(() => timeLeft(-1, 0), RangeError);
  assert.throws(() => timeLeft(0, -1), RangeError);
  assert.throws(() => timeLeft(1.5, 0), RangeError);
  assert.throws(() => timeLeft(10, 1.2), RangeError);
  assert.throws(() => timeLeft("10", 0), RangeError);
  assert.throws(() => timeLeft(10, null), RangeError);
});
