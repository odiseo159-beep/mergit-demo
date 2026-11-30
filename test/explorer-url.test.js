import { test } from "node:test";
import assert from "node:assert/strict";
import { explorerUrl } from "../src/explorer-url.js";

test("explorerUrl generates valid explorer links with lowercase hashes and addresses", () => {
  const hash = "0x" + "A".repeat(64);
  const addr = "0x" + "B".repeat(40);
  assert.equal(explorerUrl("tx", hash), `https://sepolia-explorer.giwa.io/tx/0x${"a".repeat(64)}`);
  assert.equal(explorerUrl("address", addr), `https://sepolia-explorer.giwa.io/address/0x${"b".repeat(40)}`);
  assert.equal(explorerUrl("block", 12345), "https://sepolia-explorer.giwa.io/block/12345");
  assert.equal(explorerUrl("block", 12345n), "https://sepolia-explorer.giwa.io/block/12345");
  assert.equal(explorerUrl("block", 0), "https://sepolia-explorer.giwa.io/block/0");
});

test("explorerUrl throws TypeError for unknown kind", () => {
  assert.throws(() => explorerUrl("token", "0x123"), TypeError);
  assert.throws(() => explorerUrl(null, "0x123"), TypeError);
});

test("explorerUrl throws RangeError for malformed values", () => {
  assert.throws(() => explorerUrl("tx", "0x123"), RangeError);
  assert.throws(() => explorerUrl("address", "0x123"), RangeError);
  assert.throws(() => explorerUrl("block", -1), RangeError);
  assert.throws(() => explorerUrl("block", -1n), RangeError);
  assert.throws(() => explorerUrl("block", 1.5), RangeError);
  assert.throws(() => explorerUrl("block", "12345"), RangeError);
});
