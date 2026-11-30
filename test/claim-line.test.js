import { test } from 'node:test';
import assert from 'node:assert';
import { parseClaim } from '../src/claim-line.js';

test('parseClaim ignores fenced code blocks', () => {
  const body = "Closes #1\n```\nCloses #2\n```\nFixes #3";
  assert.deepStrictEqual(parseClaim(body).closes, [1, 3]);
});

test('parseClaim empty string', () => {
  assert.deepStrictEqual(parseClaim(""), { closes: [], bounty: null });
});

test('parseClaim throws TypeError on non-string', () => {
  assert.throws(() => parseClaim(123), TypeError);
});

test('parseClaim handles keywords, case, duplicates, and bounty', () => {
  const body = "closes #10, Fixes #11, ReSolves #10\nBounty: #42\nbounty: #43";
  const res = parseClaim(body);
  assert.deepStrictEqual(res.closes, [10, 11]);
  assert.strictEqual(res.bounty, 42);
});

test('parseClaim no claim', () => {
  assert.deepStrictEqual(parseClaim("just some text"), { closes: [], bounty: null });
});
