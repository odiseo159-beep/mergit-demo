import { test } from "node:test";
import assert from "node:assert/strict";
import { feeTable } from "../src/fee-table.js";
import { MAX_FEE_BPS } from "../src/split.js";

test("returns only the 2-line header for an empty amounts array", () => {
  const expected = [
    "| Amount (wei) | Fee (wei) | Payout (wei) |",
    "|---|---|---|",
  ].join("\n");

  for (const feeBps of [0, 150, MAX_FEE_BPS]) {
    const table = feeTable([], feeBps);
    assert.equal(table, expected);
    assert.equal(table.endsWith("\n"), false);
    assert.equal(table.split("\n").length, 2);
  }
});

test("renders a table for a single amount", () => {
  const table = feeTable([500_000_000_000_000n], 150);
  assert.equal(
    table,
    [
      "| Amount (wei) | Fee (wei) | Payout (wei) |",
      "|---|---|---|",
      "| 500000000000000 | 7500000000000 | 492500000000000 |",
    ].join("\n")
  );
  assert.equal(table.endsWith("\n"), false);
});

test("renders a table for multiple amounts, preserving order and rounding", () => {
  const amounts = [0n, 1n, 10_000n, 10_000n, 123_456_789n, 10n ** 18n];
  const table = feeTable(amounts, 150);
  assert.equal(
    table,
    [
      "| Amount (wei) | Fee (wei) | Payout (wei) |",
      "|---|---|---|",
      "| 0 | 0 | 0 |",
      "| 1 | 0 | 1 |",
      "| 10000 | 150 | 9850 |",
      "| 10000 | 150 | 9850 |",
      "| 123456789 | 1851851 | 121604938 |",
      "| 1000000000000000000 | 15000000000000000 | 985000000000000000 |",
    ].join("\n")
  );
  assert.equal(table.endsWith("\n"), false);
});

test("supports feeBps = 0 (zero fee, full payout)", () => {
  const table = feeTable([0n, 1n, 1_000n, 10n ** 18n], 0);
  assert.equal(
    table,
    [
      "| Amount (wei) | Fee (wei) | Payout (wei) |",
      "|---|---|---|",
      "| 0 | 0 | 0 |",
      "| 1 | 0 | 1 |",
      "| 1000 | 0 | 1000 |",
      "| 1000000000000000000 | 0 | 1000000000000000000 |",
    ].join("\n")
  );
});

test("supports feeBps = 500 (the 5% cap)", () => {
  assert.equal(MAX_FEE_BPS, 500);
  const table = feeTable([19n, 20n, 10_000n, 10n ** 18n], 500);
  assert.equal(
    table,
    [
      "| Amount (wei) | Fee (wei) | Payout (wei) |",
      "|---|---|---|",
      "| 19 | 0 | 19 |",
      "| 20 | 1 | 19 |",
      "| 10000 | 500 | 9500 |",
      "| 1000000000000000000 | 50000000000000000 | 950000000000000000 |",
    ].join("\n")
  );
});

test("preserves exact bigint precision for very large amounts", () => {
  const huge = 10n ** 30n;
  const table = feeTable([huge], 150);
  assert.equal(
    table,
    [
      "| Amount (wei) | Fee (wei) | Payout (wei) |",
      "|---|---|---|",
      `| ${huge} | ${(huge * 150n) / 10_000n} | ${huge - (huge * 150n) / 10_000n} |`,
    ].join("\n")
  );
});

test("does not mutate the amounts array it receives", () => {
  const amounts = [10_000n, 20_000n, 500_000_000_000_000n];
  const snapshot = [...amounts];
  feeTable(amounts, 150);
  assert.deepEqual(amounts, snapshot);
});

test("throws TypeError when amounts is not an array", () => {
  const invalidInputs = [
    null,
    undefined,
    1000n,
    1000,
    "1000",
    true,
    false,
    {},
    { length: 1, 0: 1000n },
    new Set([1000n]),
    new BigUint64Array([1000n]),
    () => [1000n],
  ];

  for (const bad of invalidInputs) {
    assert.throws(
      () => feeTable(bad, 150),
      { name: "TypeError", message: "amounts must be an array" }
    );
  }
});

test("propagates TypeError from split when an amount is not a bigint", () => {
  const badAmounts = [
    1000,
    0,
    1.5,
    "1000",
    null,
    undefined,
    true,
    {},
    Number.NaN,
    Object(1000n),
  ];

  for (const bad of badAmounts) {
    assert.throws(() => feeTable([bad], 150), TypeError);
    assert.throws(() => feeTable([10_000n, bad], 150), TypeError);
  }

  // Sparse array hole yields undefined, which split rejects with TypeError.
  assert.throws(() => feeTable(new Array(1), 150), TypeError);
});

test("propagates RangeError from split when an amount is negative", () => {
  for (const bad of [-1n, -10_000n, -(10n ** 18n)]) {
    assert.throws(() => feeTable([bad], 150), RangeError);
    assert.throws(() => feeTable([10_000n, bad], 150), RangeError);
  }
});

test("propagates RangeError from split when feeBps is invalid", () => {
  const badFeeBps = [
    -1,
    -150,
    MAX_FEE_BPS + 1,
    10_000,
    1.5,
    0.1,
    Number.NaN,
    Infinity,
    -Infinity,
    "150",
    150n,
    null,
    undefined,
    {},
  ];

  for (const bad of badFeeBps) {
    assert.throws(() => feeTable([10_000n], bad), RangeError);
  }
});
