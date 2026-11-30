import { test } from 'node:test';
import assert from 'node:assert';
import { explorerUrl } from '../src/explorer-url.js';

test('explorerUrl', () => {
  assert.strictEqual(explorerUrl("tx", "0x" + "a".repeat(64)), "https://sepolia-explorer.giwa.io/tx/" + "0x" + "a".repeat(64));
  assert.strictEqual(explorerUrl("tx", "0x" + "A".repeat(64)), "https://sepolia-explorer.giwa.io/tx/" + "0x" + "a".repeat(64));
  assert.strictEqual(explorerUrl("address", "0x" + "a".repeat(40)), "https://sepolia-explorer.giwa.io/address/" + "0x" + "a".repeat(40));
  assert.strictEqual(explorerUrl("address", "0x" + "A".repeat(40)), "https://sepolia-explorer.giwa.io/address/" + "0x" + "a".repeat(40));
  assert.strictEqual(explorerUrl("block", 123), "https://sepolia-explorer.giwa.io/block/123");
  assert.strictEqual(explorerUrl("block", 123n), "https://sepolia-explorer.giwa.io/block/123");
  assert.strictEqual(explorerUrl("block", 0), "https://sepolia-explorer.giwa.io/block/0");
  
  assert.throws(() => explorerUrl("tx", "0x123"), RangeError);
  assert.throws(() => explorerUrl("address", "0x123"), RangeError);
  assert.throws(() => explorerUrl("block", -1), RangeError);
  assert.throws(() => explorerUrl("block", 1.5), RangeError);
  assert.throws(() => explorerUrl("block", "123"), RangeError);
  assert.throws(() => explorerUrl("unknown", "123"), TypeError);
});
