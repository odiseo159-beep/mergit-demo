import { test } from 'node:test';
import assert from 'node:assert';
import { validateMergitJson } from '../src/mergit-json.js';
test('validateMergitJson', () => {
  assert.deepStrictEqual(validateMergitJson({ wallets: { "odiseo159-beep": "0x23E8541dA96158d342477D694274E27639807686" } }), []);
  assert.deepStrictEqual(validateMergitJson({ funders: ["0x23E8541dA96158d342477D694274E27639807686"] }), []);
  assert.notStrictEqual(validateMergitJson(null).length, 0);
  assert.strictEqual(validateMergitJson({ unknown: 1 }).length, 1);
  assert.strictEqual(validateMergitJson({ wallets: { "-bad": "0x123" } }).length, 2);
});
