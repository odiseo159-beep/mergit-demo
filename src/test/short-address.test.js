import test from 'node:test';
import assert from 'node:assert/strict';
import { shortAddress } from '../src/short-address.js';

test('shortAddress formats valid EVM address', () => {
  assert.equal(
    shortAddress('0x23E8541dA96158d342477D694274E27639807686'),
    '0x23E8\u20267686'
  );
});

test('shortAddress throws TypeError on invalid input', () => {
  assert.throws(() => shortAddress('0x1234'), TypeError);
  assert.throws(() => shortAddress('23E8541dA96158d342477D694274E27639807686'), TypeError);
  assert.throws(() => shortAddress(null), TypeError);
  assert.throws(() => shortAddress(123), TypeError);
});
