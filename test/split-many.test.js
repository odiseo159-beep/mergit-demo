import { test } from 'node:test';
import assert from 'node:assert';
import { splitMany } from '../src/split-many.js';

test('splitMany valid amounts', () => {
  const res = splitMany([10000n, 20000n], 500);
  assert.strictEqual(res.items.length, 2);
  assert.strictEqual(res.totalPayout + res.totalFee, 30000n);
  assert.strictEqual(res.totalFee, 500n + 1000n);
});

test('splitMany empty list', () => {
  const res = splitMany([], 500);
  assert.deepStrictEqual(res.items, []);
  assert.strictEqual(res.totalPayout, 0n);
  assert.strictEqual(res.totalFee, 0n);
});

test('splitMany throws on non-array', () => {
  assert.throws(() => splitMany(1000n, 500), TypeError);
});

test('splitMany propagates split errors', () => {
  assert.throws(() => splitMany([-10n], 500), RangeError);
});
