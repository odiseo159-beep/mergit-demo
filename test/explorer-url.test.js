import { test } from "node:test";
import assert from "node:assert/strict";
import { explorerUrl } from "../src/explorer-url.js";

const HASH = "0x" + "ab".repeat(32);
const ADDR = "0x" + "cd".repeat(20);
const BASE = "https://sepolia-explorer.giwa.io";

test("builds a tx link", () => {
  assert.equal(explorerUrl("tx", HASH), `${BASE}/tx/${HASH}`);
});

test("builds an address link", () => {
  assert.equal(explorerUrl("address", ADDR), `${BASE}/address/${ADDR}`);
});

test("builds a block link from a number or a bigint", () => {
  assert.equal(explorerUrl("block", 0), `${BASE}/block/0`);
  assert.equal(explorerUrl("block", 12345), `${BASE}/block/12345`);
  assert.equal(explorerUrl("block", 12345n), `${BASE}/block/12345`);
});

test("returns hashes and addresses in lowercase", () => {
  const upperHash = "0x" + "AB".repeat(32);
  const upperAddr = "0x" + "CD".repeat(20);
  assert.equal(explorerUrl("tx", upperHash), `${BASE}/tx/${HASH}`);
  assert.equal(explorerUrl("address", upperAddr), `${BASE}/address/${ADDR}`);
});

test("rejects a bad tx hash with RangeError", () => {
  assert.throws(() => explorerUrl("tx", "0x1234"), RangeError);
  assert.throws(() => explorerUrl("tx", ADDR), RangeError);
  assert.throws(() => explorerUrl("tx", "0x" + "zz".repeat(32)), RangeError);
  assert.throws(() => explorerUrl("tx", HASH.slice(2)), RangeError);
  assert.throws(() => explorerUrl("tx", 5), RangeError);
});

test("rejects a bad address with RangeError", () => {
  assert.throws(() => explorerUrl("address", HASH), RangeError);
  assert.throws(() => explorerUrl("address", "0x1234"), RangeError);
  assert.throws(() => explorerUrl("address", ADDR.slice(2)), RangeError);
  assert.throws(() => explorerUrl("address", undefined), RangeError);
});

test("rejects a bad block with RangeError", () => {
  assert.throws(() => explorerUrl("block", -1), RangeError);
  assert.throws(() => explorerUrl("block", -1n), RangeError);
  assert.throws(() => explorerUrl("block", 1.5), RangeError);
  assert.throws(() => explorerUrl("block", NaN), RangeError);
  assert.throws(() => explorerUrl("block", "12"), RangeError);
});

test("rejects an unknown kind with TypeError", () => {
  assert.throws(() => explorerUrl("token", ADDR), TypeError);
  assert.throws(() => explorerUrl(undefined, ADDR), TypeError);
});
