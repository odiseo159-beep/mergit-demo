import { test } from "node:test";
import assert from "node:assert/strict";
import { timeLeft } from "../src/time-left.js";

test("timeLeft one day or more gives days and hours rounded down", () => {
  assert.equal(timeLeft(90061, 0), "1d 1h");
  assert.equal(timeLeft(86400, 0), "1d 0h");
  assert.equal(timeLeft(172800 + 7200 + 59, 0), "2d 2h");
  assert.equal(timeLeft(1000000 + 90061, 1000000), "1d 1h");
});

test("timeLeft one hour or more gives hours and minutes rounded down", () => {
  assert.equal(timeLeft(3600, 0), "1h 0m");
  assert.equal(timeLeft(3660, 0), "1h 1m");
  assert.equal(timeLeft(7200 + 1200 + 45, 0), "2h 20m");
  assert.equal(timeLeft(86399, 0), "23h 59m");
});

test("timeLeft less than an hour gives minutes rounded down", () => {
  assert.equal(timeLeft(150, 0), "2m");
  assert.equal(timeLeft(60, 0), "1m");
  assert.equal(timeLeft(3599, 0), "59m");
});

test("timeLeft less than a minute gives <1m", () => {
  assert.equal(timeLeft(5, 5), "<1m");
  assert.equal(timeLeft(0, 0), "<1m");
  assert.equal(timeLeft(59, 0), "<1m");
  assert.equal(timeLeft(1, 0), "<1m");
});

test("timeLeft past the deadline returns expired", () => {
  assert.equal(timeLeft(0, 1), "expired");
  assert.equal(timeLeft(100, 101), "expired");
  assert.equal(timeLeft(100, 5000), "expired");
});

test("timeLeft throws RangeError for negative arguments", () => {
  assert.throws(() => timeLeft(-1, 0), RangeError);
  assert.throws(() => timeLeft(0, -1), RangeError);
  assert.throws(() => timeLeft(-10, -20), RangeError);
});

test("timeLeft throws RangeError for non-integer arguments", () => {
  assert.throws(() => timeLeft(1.5, 0), RangeError);
  assert.throws(() => timeLeft(0, 2.5), RangeError);
  assert.throws(() => timeLeft(NaN, 0), RangeError);
  assert.throws(() => timeLeft(Infinity, 0), RangeError);
  assert.throws(() => timeLeft("3600", 0), RangeError);
  assert.throws(() => timeLeft(0, "0"), RangeError);
  assert.throws(() => timeLeft(null, 0), RangeError);
  assert.throws(() => timeLeft(undefined, 0), RangeError);
  assert.throws(() => timeLeft({}, 0), RangeError);
});
