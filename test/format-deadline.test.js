import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDeadline } from "../src/format-deadline.js";

test("formats the escrow deadline from the issue", () => {
  assert.equal(formatDeadline(1796447642), "Dec 5, 2026, 05:14 UTC");
});

test("formats midnight and single-digit days with two-digit time", () => {
  assert.equal(formatDeadline(0), "Jan 1, 1970, 00:00 UTC");
  assert.equal(formatDeadline(1767225600), "Jan 1, 2026, 00:00 UTC");
});

test("accepts bigint deadlines", () => {
  assert.equal(formatDeadline(1796447642n), "Dec 5, 2026, 05:14 UTC");
});

test("ignores the machine time zone", () => {
  const original = process.env.TZ;
  process.env.TZ = "Pacific/Honolulu";
  try {
    assert.equal(formatDeadline(1796447642), "Dec 5, 2026, 05:14 UTC");
    assert.equal(formatDeadline(1796447642n), "Dec 5, 2026, 05:14 UTC");
  } finally {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  }
});

test("rejects non number and non bigint inputs", () => {
  assert.throws(() => formatDeadline("1796447642"), TypeError);
  assert.throws(() => formatDeadline(null), TypeError);
  assert.throws(() => formatDeadline(undefined), TypeError);
});

test("rejects negative and fractional values", () => {
  assert.throws(() => formatDeadline(-1), RangeError);
  assert.throws(() => formatDeadline(-1n), RangeError);
  assert.throws(() => formatDeadline(1.5), RangeError);
});
