import { test } from 'node:test';
import assert from 'node:assert';
import { formatDeadline } from '../src/format-deadline.js';

test('formatDeadline', () => {
  assert.strictEqual(formatDeadline(1796447642), "Dec 5, 2026, 05:14 UTC");
  assert.strictEqual(formatDeadline(1796447642n), "Dec 5, 2026, 05:14 UTC");
  assert.throws(() => formatDeadline("1796447642"), TypeError);
  assert.throws(() => formatDeadline(-1), RangeError);
  assert.throws(() => formatDeadline(1.5), RangeError);
  
  const oldTz = process.env.TZ;
  process.env.TZ = 'Asia/Tokyo';
  assert.strictEqual(formatDeadline(1796447642), "Dec 5, 2026, 05:14 UTC");
  process.env.TZ = oldTz;
});
