import { test } from "node:test";
import assert from "node:assert/strict";
import { feeTable } from "../src/fee-table.js";

test("feeTable builds markdown table for amounts and fee", () => {
  const table = feeTable([500000000000000n], 150);
  const expected = [
    "| Amount (wei) | Fee (wei) | Payout (wei) |",
    "|---|---|---|",
    "| 500000000000000 | 7500000000000 | 492500000000000 |"
  ].join("\n");
  assert.equal(table, expected);
});

test("feeTable with empty list returns only headers without trailing newline", () => {
  const table = feeTable([], 150);
  const expected = "| Amount (wei) | Fee (wei) | Payout (wei) |\n|---|---|---|";
  assert.equal(table, expected);
});

test("feeTable validates amounts is array", () => {
  assert.throws(() => feeTable("not-array", 150), TypeError);
  assert.throws(() => feeTable(null, 150), TypeError);
  assert.throws(() => feeTable({}, 150), TypeError);
});

test("feeTable propagates split errors on invalid items or fee", () => {
  assert.throws(() => feeTable([100], 150), TypeError); // number instead of bigint
  assert.throws(() => feeTable([100n], 600), RangeError); // fee > 500
});
