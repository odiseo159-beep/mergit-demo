import { test } from "node:test";
import assert from "node:assert/strict";
import { explorerUrl } from "../src/explorer-url.js";

test("builds a tx link", () => {
  const hash = "0x" + "a".repeat(64);
  assert.equal(explorerUrl("tx", hash), `https://sepolia-explorer.giwa.io/tx/${hash}`);
});

test("builds an address link", () => {
  const addr = "0x" + "b".repeat(40);
  assert.equal(explorerUrl("address", addr), `https://sepolia-explorer.giwa.io/address/${addr}`);
});

test("builds a block link from a number or a bigint", () => {
  assert.equal(explorerUrl("block", 42), "https://sepolia-explorer.giwa.io/block/42");
  assert.equal(explorerUrl("block", 0n), "https://sepolia-explorer.giwa.io/block/0");
});

test("lowercases hashes and addresses", () => {
  assert.equal(
    explorerUrl("tx", "0x" + "A".repeat(64)),
    `https://sepolia-explorer.giwa.io/tx/0x${"a".repeat(64)}`
  );
  assert.equal(
    explorerUrl("address", "0x" + "B".repeat(40)),
    `https://sepolia-explorer.giwa.io/address/0x${"b".repeat(40)}`
  );
});

test("rejects a malformed tx hash", () => {
  assert.throws(() => explorerUrl("tx", "0xabc"), RangeError);
  assert.throws(() => explorerUrl("tx", "abc".repeat(22)), RangeError);
  assert.throws(() => explorerUrl("tx", "0x" + "a".repeat(63)), RangeError);
  assert.throws(() => explorerUrl("tx", "0x" + "g".repeat(64)), RangeError);
  assert.throws(() => explorerUrl("tx", 42), RangeError);
});

test("rejects a malformed address", () => {
  assert.throws(() => explorerUrl("address", "0xabc"), RangeError);
  assert.throws(() => explorerUrl("address", "0x" + "b".repeat(39)), RangeError);
  assert.throws(() => explorerUrl("address", "0x" + "b".repeat(41)), RangeError);
  assert.throws(() => explorerUrl("address", "abc".repeat(14)), RangeError);
});

test("rejects a malformed block", () => {
  assert.throws(() => explorerUrl("block", -1), RangeError);
  assert.throws(() => explorerUrl("block", -1n), RangeError);
  assert.throws(() => explorerUrl("block", 1.5), RangeError);
  assert.throws(() => explorerUrl("block", "42"), RangeError);
});

test("rejects an unknown kind", () => {
  assert.throws(() => explorerUrl("receipt", "0x" + "a".repeat(64)), TypeError);
  assert.throws(() => explorerUrl(undefined, "x"), TypeError);
  assert.throws(() => explorerUrl("TX", "0x" + "a".repeat(64)), TypeError);
});
