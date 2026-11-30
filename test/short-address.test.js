import { test } from 'node:test';
import assert from 'node:assert';
import { shortAddress } from '../src/short-address.js';

test('shortAddress', () => {
  assert.strictEqual(shortAddress("0x23E8541dA96158d342477D694274E27639807686"), "0x23E8…7686");
  assert.throws(() => shortAddress("0x123"), TypeError);
  assert.throws(() => shortAddress(123), TypeError);
});
