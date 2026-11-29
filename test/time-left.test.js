import { test } from "node:test";
import assert from "node:assert/strict";
import { timeLeft } from "../src/time-left.js";

test("returns 'expired' when now is past deadline", () => {
  assert.equal(timeLeft(100, 101), "expired");
  assert.equal(timeLeft(0, 1), "expired");
  assert.equal(timeLeft(100, 100_000), "expired");
});

test("returns '<1m' when less than 60 seconds remain, including zero", () => {
  assert.equal(timeLeft(0, 0), "<1m");
  assert.equal(timeLeft(100, 100), "<1m");
  assert.equal(timeLeft(101, 100), "<1m");
  assert.equal(timeLeft(59, 0), "<1m");
});

test("returns whole minutes when 1 to 59 minutes remain", () => {
  assert.equal(timeLeft(60, 0), "1m");
  assert.equal(timeLeft(119, 0), "1m");
  assert.equal(timeLeft(150, 0), "2m");
  assert.equal(timeLeft(3599, 0), "59m");
});

test("returns hours and minutes when 1 to 23 hours remain", () => {
  assert.equal(timeLeft(3600, 0), "1h 0m");
  assert.equal(timeLeft(3659, 0), "1h 0m");
  assert.equal(timeLeft(3660, 0), "1h 1m");
  assert.equal(timeLeft(7385, 0), "2h 3m");
  assert.equal(timeLeft(86399, 0), "23h 59m");
});

test("returns days and hours when 24 hours or more remain", () => {
  assert.equal(timeLeft(86400, 0), "1d 0h");
  assert.equal(timeLeft(89999, 0), "1d 0h");
  assert.equal(timeLeft(90061, 0), "1d 1h");
  assert.equal(timeLeft(30 * 86400 + 15 * 3600 + 45 * 60 + 30, 0), "30d 15h");
});

test("handles non-zero now timestamps accurately", () => {
  assert.equal(timeLeft(1000, 850), "2m");
  assert.equal(timeLeft(1_700_003_660, 1_700_000_000), "1h 1m");
  assert.equal(timeLeft(150, -0), "2m");
  assert.equal(timeLeft(-0, -0), "<1m");
});

test("supports bigint and mixed number/bigint arguments", () => {
  assert.equal(timeLeft(100n, 101n), "expired");
  assert.equal(timeLeft(100n, 100n), "<1m");
  assert.equal(timeLeft(150n, 0n), "2m");
  assert.equal(timeLeft(3600n, 0n), "1h 0m");
  assert.equal(timeLeft(90061n, 0n), "1d 1h");

  assert.equal(timeLeft(1_700_090_061n, 1_700_000_000), "1d 1h");
  assert.equal(timeLeft(1_700_003_600, 1_700_000_000n), "1h 0m");
  assert.equal(timeLeft(100n, 101), "expired");
  assert.equal(timeLeft(100, 101n), "expired");
});

test("preserves exact precision for large bigint timestamps", () => {
  const base = 10n ** 20n;
  assert.equal(timeLeft(base + 90061n, base), "1d 1h");
  assert.equal(timeLeft(base + 150n, base), "2m");
  assert.equal(timeLeft(base, base + 1n), "expired");

  const hugeDays = 10n ** 400n;
  assert.equal(timeLeft(hugeDays * 86400n + 3600n, 0n), `${hugeDays}d 1h`);
});

test("throws RangeError for negative numbers or negative bigints", () => {
  for (const bad of [-1, -100, -1n, -100n, -(10n ** 30n)]) {
    assert.throws(() => timeLeft(bad, 0), RangeError);
    assert.throws(() => timeLeft(bad, 100), RangeError);
    assert.throws(() => timeLeft(100, bad), RangeError);
    assert.throws(() => timeLeft(100n, bad), RangeError);
  }
});

test("throws RangeError for non-integer, non-finite, or non-numeric arguments", () => {
  const invalid = [
    1.5,
    0.1,
    -0.5,
    1e-7,
    Number.NaN,
    Infinity,
    -Infinity,
    "100",
    "0",
    "",
    null,
    undefined,
    true,
    false,
    {},
    [],
    [0],
    new Number(100),
    Object(100n),
    Symbol("s"),
    () => 0,
  ];

  for (const bad of invalid) {
    assert.throws(() => timeLeft(bad, 0), RangeError);
    assert.throws(() => timeLeft(bad, 100), RangeError);
    assert.throws(() => timeLeft(100, bad), RangeError);
    assert.throws(() => timeLeft(100n, bad), RangeError);
  }

  assert.throws(() => timeLeft(), RangeError);
  assert.throws(() => timeLeft(100), RangeError);
});
