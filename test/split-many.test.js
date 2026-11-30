import { test } from "node:test";
import assert from "node:assert/strict";
import { splitMany } from "../src/split-many.js";

test("splitMany splits multiple bounties and totals equal sum of amounts", () => {
  const amounts = [500000000000000n, 1000000000000000n, 250000000000000n];
  const feeBps = 150;
  const result = splitMany(amounts, feeBps);

  assert.equal(result.items.length, 3);
  const sumAmounts = amounts.reduce((a, b) => a + b, 0n);
  assert.equal(result.totalPayout + result.totalFee, sumAmounts);

  for (let i = 0; i < amounts.length; i++) {
    assert.equal(result.items[i].payout + result.items[i].fee, amounts[i]);
  }
});

test("splitMany empty list gives empty items and 0n totals", () => {
  const result = splitMany([], 150);
  assert.deepEqual(result, {
    items: [],
    totalPayout: 0n,
    totalFee: 0n
  });
});

test("splitMany throws TypeError when amounts is not an array", () => {
  assert.throws(() => splitMany(null, 150), TypeError);
  assert.throws(() => splitMany(undefined, 150), TypeError);
  assert.throws(() => splitMany(1000n, 150), TypeError);
  assert.throws(() => splitMany("not an array", 150), TypeError);
  assert.throws(() => splitMany({}, 150), TypeError);
});

test("splitMany fails on bad amounts the same way split does", () => {
  assert.throws(() => splitMany([100], 150), TypeError);
  assert.throws(() => splitMany([-10n], 150), RangeError);
  assert.throws(() => splitMany(["100n"], 150), TypeError);
});

test("splitMany fails on bad feeBps the same way split does", () => {
  assert.throws(() => splitMany([1000n], -1), RangeError);
  assert.throws(() => splitMany([1000n], 501), RangeError);
  assert.throws(() => splitMany([1000n], 1.5), RangeError);
  assert.throws(() => splitMany([], -10), RangeError);
  assert.throws(() => splitMany([], 600), RangeError);
});
