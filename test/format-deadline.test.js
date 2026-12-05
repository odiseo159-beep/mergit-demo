import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDeadline } from "../src/format-deadline.js";

test("formats a Unix-seconds deadline in UTC", () => {
  assert.equal(formatDeadline(1796447642), "Dec 5, 2026, 05:14 UTC");
});

test("accepts a bigint", () => {
  assert.equal(formatDeadline(1796447642n), "Dec 5, 2026, 05:14 UTC");
});

test("pads hours and minutes", () => {
  assert.equal(formatDeadline(1767225600), "Jan 1, 2026, 00:00 UTC");
  assert.equal(formatDeadline(1767225630), "Jan 1, 2026, 00:00 UTC");
  assert.equal(formatDeadline(1767225660), "Jan 1, 2026, 00:01 UTC");
  assert.equal(formatDeadline(1767232865), "Jan 1, 2026, 02:01 UTC");
});

test("rejects anything that is not a number or a bigint", () => {
  assert.throws(() => formatDeadline("1796447642"), TypeError);
  assert.throws(() => formatDeadline(null), TypeError);
  assert.throws(() => formatDeadline(undefined), TypeError);
  assert.throws(() => formatDeadline({}), TypeError);
});

test("rejects a negative or fractional value", () => {
  assert.throws(() => formatDeadline(-1), RangeError);
  assert.throws(() => formatDeadline(-1n), RangeError);
  assert.throws(() => formatDeadline(1.5), RangeError);
});

test("output does not depend on the host time zone", async () => {
  const { execFileSync } = await import("node:child_process");
  const out = execFileSync(
    process.execPath,
    ["--input-type=module", "-e",
      'import { formatDeadline } from "./src/format-deadline.js"; process.stdout.write(formatDeadline(1796447642));'],
    { env: { ...process.env, TZ: "America/Los_Angeles" }, encoding: "utf8" }
  ).trim();
  assert.equal(out, "Dec 5, 2026, 05:14 UTC");
});
