import { test } from "node:test";
import assert from "node:assert/strict";
import { feeTable } from "../src/fee-table.js";

test("feeTable produces correct headers and row for single amount", () => {
  const result = feeTable([500000000000000n], 150);
  const expected = [
    "| Amount (wei) | Fee (wei) | Payout (wei) |",
    "|---|---|---|",
    "| 500000000000000 | 7500000000000 | 492500000000000 |"
  ].join("\n");
  assert.equal(result, expected);
});

test("feeTable empty list gives only two header lines", () => {
  const result = feeTable([], 150);
  const expected = "| Amount (wei) | Fee (wei) | Payout (wei) |\n|---|---|---|";
  assert.equal(result, expected);
});

test("feeTable multiple rows in order without trailing newline", () => {
  const amounts = [10000n, 20000n, 0n];
  const result = feeTable(amounts, 100);
  const expected = [
    "| Amount (wei) | Fee (wei) | Payout (wei) |",
    "|---|---|---|",
    "| 10000 | 100 | 9900 |",
    "| 20000 | 200 | 19800 |",
    "| 0 | 0 | 0 |"
  ].join("\n");
  assert.equal(result, expected);
  assert.equal(result.endsWith("\n"), false);
});

test("feeTable throws TypeError when amounts is not an array", () => {
  assert.throws(() => feeTable(null, 150), TypeError);
  assert.throws(() => feeTable(undefined, 150), TypeError);
  assert.throws(() => feeTable(100n, 150), TypeError);
  assert.throws(() => feeTable("not an array", 150), TypeError);
  assert.throws(() => feeTable({}, 150), TypeError);
  assert.throws(() => feeTable(true, 150), TypeError);
});

test("feeTable fails on bad amounts the way split does", () => {
  assert.throws(() => feeTable([123], 150), TypeError);
  assert.throws(() => feeTable(["10000"], 150), TypeError);
  assert.throws(() => feeTable([-500n], 150), RangeError);
});

test("feeTable fails on bad feeBps the way split does", () => {
  assert.throws(() => feeTable([1000n], -1), RangeError);
  assert.throws(() => feeTable([1000n], 501), RangeError);
  assert.throws(() => feeTable([1000n], 1.5), RangeError);
  assert.throws(() => feeTable([], -10), RangeError);
  assert.throws(() => feeTable([], 600), RangeError);
});
