import test from "node:test";
import assert from "node:assert/strict";
import { explorerUrl } from "../src/explorer-url.js";

test("builds GIWA explorer links", () => {
  assert.equal(explorerUrl("tx", "0xabc"), "https://sepolia-explorer.giwa.io/tx/0xabc");
  assert.equal(explorerUrl("address", "0x123"), "https://sepolia-explorer.giwa.io/address/0x123");
  assert.equal(explorerUrl("block", "42"), "https://sepolia-explorer.giwa.io/block/42");
});

test("rejects invalid kind or empty value", () => {
  assert.throws(() => explorerUrl("token", "0x1"), RangeError);
  assert.throws(() => explorerUrl("tx", ""), TypeError);
});
