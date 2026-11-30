import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { formatDeadline } from "../src/format-deadline.js";

test("turns a deadline into the date on the receipt", () => {
  assert.equal(formatDeadline(1796447642), "Dec 5, 2026, 05:14 UTC");
});

test("accepts a bigint, as the chain returns", () => {
  assert.equal(formatDeadline(1796447642n), "Dec 5, 2026, 05:14 UTC");
});

test("pads hours and minutes to two digits", () => {
  // 2026-01-02T03:04:00Z: both the hour and the minute are single digits.
  assert.equal(formatDeadline(1767323040), "Jan 2, 2026, 03:04 UTC");
});

test("the epoch is shown in UTC", () => {
  assert.equal(formatDeadline(0), "Jan 1, 1970, 00:00 UTC");
  assert.equal(formatDeadline(0n), "Jan 1, 1970, 00:00 UTC");
});

test("rejects what is not a number or a bigint", () => {
  for (const bad of ["1796447642", null, undefined, {}, [], true]) {
    assert.throws(() => formatDeadline(bad), TypeError);
  }
});

test("rejects a number that is not a whole number", () => {
  for (const bad of [1.5, Number.NaN, Infinity, -Infinity]) {
    assert.throws(() => formatDeadline(bad), RangeError);
  }
});

test("rejects a negative value", () => {
  assert.throws(() => formatDeadline(-1), RangeError);
  assert.throws(() => formatDeadline(-1n), RangeError);
});

test("stays UTC when the machine is in another time zone", () => {
  const moduleUrl = new URL("../src/format-deadline.js", import.meta.url).href;
  const script =
    `import { formatDeadline } from ${JSON.stringify(moduleUrl)};` +
    `process.stdout.write(formatDeadline(1796447642n));`;
  for (const tz of ["America/New_York", "Asia/Kolkata", "Pacific/Kiritimati"]) {
    const out = execFileSync(process.execPath, ["--input-type=module", "-e", script], {
      env: { ...process.env, TZ: tz },
      encoding: "utf8",
    });
    assert.equal(out, "Dec 5, 2026, 05:14 UTC", `TZ=${tz}`);
  }
});
