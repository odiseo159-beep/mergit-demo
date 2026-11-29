import { test } from "node:test";
import assert from "node:assert/strict";
import { explorerUrl } from "../src/explorer-url.js";

const TX_HASH = "0x" + "a".repeat(64);
const ADDRESS = "0x" + "b".repeat(40);
const BLOCK_NUM = 123;
const BLOCK_BIGINT = 456n;

test("explorerUrl builds tx link with lowercase hash", () => {
  const url = explorerUrl("tx", TX_HASH.toUpperCase());
  assert.equal(url, `https://sepolia-explorer.giwa.io/tx/${TX_HASH}`);
});

test("explorerUrl builds address link with lowercase address", () => {
  const url = explorerUrl("address", ADDRESS.toUpperCase());
  assert.equal(url, `https://sepolia-explorer.giwa.io/address/${ADDRESS}`);
});

test("explorerUrl builds block link from number", () => {
  const url = explorerUrl("block", BLOCK_NUM);
  assert.equal(url, `https://sepolia-explorer.giwa.io/block/${BLOCK_NUM}`);
});

test("explorerUrl builds block link from bigint", () => {
  const url = explorerUrl("block", BLOCK_BIGINT);
  assert.equal(url, `https://sepolia-explorer.giwa.io/block/${BLOCK_BIGINT}`);
});

test("explorerUrl throws RangeError for invalid tx hash", () => {
  assert.throws(() => explorerUrl("tx", "0x123"), RangeError);
});

test("explorerUrl throws RangeError for invalid address", () => {
  assert.throws(() => explorerUrl("address", "0x123"), RangeError);
});

test("explorerUrl throws RangeError for negative block number", () => {
  assert.throws(() => explorerUrl("block", -1), RangeError);
});

test("explorerUrl throws RangeError for non‑integer block number", () => {
  assert.throws(() => explorerUrl("block", 1.5), RangeError);
});

test("explorerUrl throws TypeError for unknown kind", () => {
  assert.throws(() => explorerUrl("foo", "bar"), TypeError);
});