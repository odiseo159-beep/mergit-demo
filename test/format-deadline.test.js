import { test } from "node:test";
import assert from "node:assert/strict";
feat/format-deadline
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
=======
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { formatDeadline } from "../src/format-deadline.js";

test("formats the issue example", () => {
  assert.equal(formatDeadline(1796447642), "Dec 5, 2026, 05:14 UTC");
});

test("accepts a bigint, as the chain returns", () => {
  assert.equal(formatDeadline(1796447642n), "Dec 5, 2026, 05:14 UTC");
});

test("always uses UTC, with two-digit hours and minutes", () => {
  assert.equal(formatDeadline(0), "Jan 1, 1970, 00:00 UTC");
  assert.equal(formatDeadline(1700000000), "Nov 14, 2023, 22:13 UTC");
});

test("gives the same answer in another time zone", () => {
  const repoRoot = fileURLToPath(new URL("../", import.meta.url));
  const out = execFileSync(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      "import { formatDeadline } from './src/format-deadline.js'; console.log(formatDeadline(1796447642));",
    ],
    { cwd: repoRoot, env: { ...process.env, TZ: "America/New_York" }, encoding: "utf8" },
  ).trim();
  assert.equal(out, "Dec 5, 2026, 05:14 UTC");
});

test("rejects what is not a number or a bigint", () => {
  assert.throws(() => formatDeadline("1796447642"), TypeError);
  assert.throws(() => formatDeadline(null), TypeError);
  assert.throws(() => formatDeadline(undefined), TypeError);
  assert.throws(() => formatDeadline({}), TypeError);
  assert.throws(() => formatDeadline(true), TypeError);
});

test("rejects a negative value or a number that is not whole", () => {
  assert.throws(() => formatDeadline(-1), RangeError);
  assert.throws(() => formatDeadline(-1n), RangeError);
  assert.throws(() => formatDeadline(1.5), RangeError);
  assert.throws(() => formatDeadline(Number.NaN), RangeError);
  assert.throws(() => formatDeadline(Infinity), RangeError);
});

test("handles the largest date JavaScript can represent", () => {
  assert.equal(formatDeadline(8640000000000), "Sep 13, 275760, 00:00 UTC");
  assert.equal(formatDeadline(8640000000000n), "Sep 13, 275760, 00:00 UTC");
});

test("rejects a timestamp past the largest representable date", () => {
  assert.throws(() => formatDeadline(8640000000001), RangeError);
  assert.throws(() => formatDeadline(8640000000001n), RangeError);
  assert.throws(() => formatDeadline(Number.MAX_SAFE_INTEGER), RangeError);
  assert.throws(() => formatDeadline(1e20), RangeError);
  assert.throws(() => formatDeadline(2n ** 64n - 1n), RangeError);
main
});
