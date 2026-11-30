import { test } from 'node:test';
import assert from 'node:assert';
import { isAddress } from '../src/address.js';

test('isAddress', () => {
  assert.strictEqual(isAddress("0x23E8541dA96158d342477D694274E27639807686"), true);
  assert.strictEqual(isAddress("0x23e8541da96158d342477d694274e27639807686"), true);
  assert.strictEqual(isAddress("0x123"), false);
  assert.strictEqual(isAddress("23E8541dA96158d342477D694274E27639807686"), false);
  assert.strictEqual(isAddress("0xZZZ8541dA96158d342477D694274E27639807686"), false);
  assert.strictEqual(isAddress(123), false);
  assert.strictEqual(isAddress(null), false);
  assert.strictEqual(isAddress(undefined), false);
});
