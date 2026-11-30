import { test } from 'node:test';
import assert from 'node:assert';
import { timeLeft } from '../src/time-left.js';
test('timeLeft', () => {
  assert.strictEqual(timeLeft(90061, 0), "1d 1h");
  assert.strictEqual(timeLeft(3600, 0), "1h 0m");
  assert.strictEqual(timeLeft(150, 0), "2m");
  assert.strictEqual(timeLeft(5, 5), "<1m");
  assert.strictEqual(timeLeft(0, 10), "expired");
  assert.throws(() => timeLeft(-1, 0), RangeError);
  assert.throws(() => timeLeft(1.5, 0), RangeError);
});
