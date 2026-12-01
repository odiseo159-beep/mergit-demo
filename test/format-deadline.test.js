import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDeadline } from "../src/format-deadline.js";

test("formats a Unix timestamp in UTC", () => {
  assert.equal(
    formatDeadline(1796447642),
    "Dec 5, 2026, 05:14 UTC"
  );
});

test("accepts bigint timestamps", () => {
  assert.equal(
    formatDeadline(1796447642n),
    "Dec 5, 2026, 05:14 UTC"
  );
});

test("always uses UTC regardless of machine timezone", () => {
  const previousTZ = process.env.TZ;

  try {
    process.env.TZ = "America/Los_Angeles";

    assert.equal(
      formatDeadline(1796447642),
      "Dec 5, 2026, 05:14 UTC"
    );
  } finally {
    if (previousTZ === undefined) {
      delete process.env.TZ;
    } else {
      process.env.TZ = previousTZ;
    }
  }
});

test("rejects unsupported input types", () => {
  for (const value of ["1796447642", null, undefined, {}, true]) {
    assert.throws(() => formatDeadline(value), TypeError);
  }
});

test("rejects negative and fractional numbers", () => {
  assert.throws(() => formatDeadline(-1), RangeError);
  assert.throws(() => formatDeadline(1.5), RangeError);
  assert.throws(() => formatDeadline(-1n), RangeError);
});

test("rejects dates outside the supported range", () => {
  assert.throws(() => formatDeadline(9000000000000), RangeError);
});
