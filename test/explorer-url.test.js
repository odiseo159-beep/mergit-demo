import { test } from "node:test";
import assert from "node:assert/strict";
import { explorerUrl } from "../src/explorer-url.js";

const TX_HASH = "0x" + "a".repeat(64);
const ADDR = "0x" + "b".repeat(40);

test("explorerUrl tx builds correct lowercase URL", () => {
  const hashUpper = "0x" + "A".repeat(32) + "B".repeat(32);
  const expected = "https://sepolia-explorer.giwa.io/tx/0x" + "a".repeat(32) + "b".repeat(32);
  assert.equal(explorerUrl("tx", hashUpper), expected);
});

test("explorerUrl address builds correct lowercase URL", () => {
  const addrMixed = "0x" + "1234567890AbCdEf1234567890aBcDeF12345678";
  const expected = "https://sepolia-explorer.giwa.io/address/0x1234567890abcdef1234567890abcdef12345678";
  assert.equal(explorerUrl("address", addrMixed), expected);
});

test("explorerUrl block accepts number and builds correct URL", () => {
  assert.equal(explorerUrl("block", 0), "https://sepolia-explorer.giwa.io/block/0");
  assert.equal(explorerUrl("block", 123456), "https://sepolia-explorer.giwa.io/block/123456");
});

test("explorerUrl block accepts bigint and builds correct URL", () => {
  assert.equal(explorerUrl("block", 0n), "https://sepolia-explorer.giwa.io/block/0");
  assert.equal(explorerUrl("block", 987654321n), "https://sepolia-explorer.giwa.io/block/987654321");
});

test("explorerUrl throws TypeError for unknown kind", () => {
  assert.throws(() => explorerUrl("token", TX_HASH), TypeError);
  assert.throws(() => explorerUrl("contract", ADDR), TypeError);
  assert.throws(() => explorerUrl(null, ADDR), TypeError);
  assert.throws(() => explorerUrl(undefined, ADDR), TypeError);
  assert.throws(() => explorerUrl(123, ADDR), TypeError);
});

test("explorerUrl throws RangeError for invalid tx", () => {
  assert.throws(() => explorerUrl("tx", "0x123"), RangeError);
  assert.throws(() => explorerUrl("tx", "0x" + "g".repeat(64)), RangeError);
  assert.throws(() => explorerUrl("tx", "0x" + "a".repeat(63)), RangeError);
  assert.throws(() => explorerUrl("tx", "0x" + "a".repeat(65)), RangeError);
  assert.throws(() => explorerUrl("tx", 123), RangeError);
  assert.throws(() => explorerUrl("tx", null), RangeError);
});

test("explorerUrl throws RangeError for invalid address", () => {
  assert.throws(() => explorerUrl("address", "0x123"), RangeError);
  assert.throws(() => explorerUrl("address", "0x" + "g".repeat(40)), RangeError);
  assert.throws(() => explorerUrl("address", "0x" + "a".repeat(39)), RangeError);
  assert.throws(() => explorerUrl("address", "0x" + "a".repeat(41)), RangeError);
  assert.throws(() => explorerUrl("address", 123), RangeError);
  assert.throws(() => explorerUrl("address", null), RangeError);
});

test("explorerUrl throws RangeError for invalid block", () => {
  assert.throws(() => explorerUrl("block", -1), RangeError);
  assert.throws(() => explorerUrl("block", -1n), RangeError);
  assert.throws(() => explorerUrl("block", 12.34), RangeError);
  assert.throws(() => explorerUrl("block", "123"), RangeError);
  assert.throws(() => explorerUrl("block", NaN), RangeError);
  assert.throws(() => explorerUrl("block", Infinity), RangeError);
  assert.throws(() => explorerUrl("block", null), RangeError);
  assert.throws(() => explorerUrl("block", undefined), RangeError);
});
