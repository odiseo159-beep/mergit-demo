import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDeadline } from '../src/format-deadline.js';

// 1796447642 → "Dec 5, 2026, 05:14 UTC"
test('formats the reference timestamp correctly', () => {
  assert.equal(formatDeadline(1796447642), 'Dec 5, 2026, 05:14 UTC');
});

test('accepts bigint', () => {
  assert.equal(formatDeadline(1796447642n), 'Dec 5, 2026, 05:14 UTC');
});

test('works regardless of TZ env var', () => {
  const originalTZ = process.env.TZ;
  process.env.TZ = 'America/Sao_Paulo';
  assert.equal(formatDeadline(1796447642), 'Dec 5, 2026, 05:14 UTC');
  if (originalTZ === undefined) {
    delete process.env.TZ;
  } else {
    process.env.TZ = originalTZ;
  }
});

test('throws TypeError for string', () => {
  assert.throws(() => formatDeadline('1796447642'), TypeError);
});

test('throws TypeError for null', () => {
  assert.throws(() => formatDeadline(null), TypeError);
});

test('throws TypeError for undefined', () => {
  assert.throws(() => formatDeadline(undefined), TypeError);
});

test('throws RangeError for negative number', () => {
  assert.throws(() => formatDeadline(-1), RangeError);
});

test('throws RangeError for negative bigint', () => {
  assert.throws(() => formatDeadline(-1n), RangeError);
});

test('throws RangeError for non-integer number', () => {
  assert.throws(() => formatDeadline(1796447642.5), RangeError);
});

test('formats zero (epoch)', () => {
  assert.equal(formatDeadline(0), 'Jan 1, 1970, 00:00 UTC');
});

test('formats bigint zero', () => {
  assert.equal(formatDeadline(0n), 'Jan 1, 1970, 00:00 UTC');
});

test('hours and minutes padded with two digits', () => {
  // 2000-01-01 01:05:00 UTC = 946688700
  assert.equal(formatDeadline(946688700), 'Jan 1, 2000, 01:05 UTC');
});
