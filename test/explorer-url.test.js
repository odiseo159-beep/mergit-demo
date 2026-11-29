import { test } from "node:test";
import assert from "node:assert/strict";
import { explorerUrl } from "../src/explorer-url.js";

test("builds tx link with lowercase hash", () => {
  const hash = "0x" + "a1b2c3d4e5f6".padEnd(64, "0");
  const upperHash = "0x" + "A1B2C3D4E5F6".padEnd(64, "0");
  assert.equal(explorerUrl("tx", hash), `https://sepolia-explorer.giwa.io/tx/${hash}`);
  assert.equal(explorerUrl("tx", upperHash), `https://sepolia-explorer.giwa.io/tx/${hash}`);
});

test("builds address link with lowercase address", () => {
  const addr = "0x23E8541dA96158d342477D694274E27639807686";
  assert.equal(
    explorerUrl("address", addr),
    "https://sepolia-explorer.giwa.io/address/0x23e8541da96158d342477d694274e27639807686"
  );
});

test("builds block link with number or bigint >= 0", () => {
  assert.equal(explorerUrl("block", 0), "https://sepolia-explorer.giwa.io/block/0");
  assert.equal(explorerUrl("block", 12345), "https://sepolia-explorer.giwa.io/block/12345");
  assert.equal(explorerUrl("block", 0n), "https://sepolia-explorer.giwa.io/block/0");
  assert.equal(explorerUrl("block", 9876543210n), "https://sepolia-explorer.giwa.io/block/9876543210");
});

test("rejects invalid tx hash with RangeError", () => {
  assert.throws(() => explorerUrl("tx", "0x123"), RangeError);
  assert.throws(() => explorerUrl("tx", "123".padEnd(64, "0")), RangeError); // missing 0x
  assert.throws(() => explorerUrl("tx", "0x" + "g".repeat(64)), RangeError); // invalid hex
  assert.throws(() => explorerUrl("tx", 12345), RangeError);
  assert.throws(() => explorerUrl("tx", null), RangeError);
});

test("rejects invalid address with RangeError", () => {
  assert.throws(() => explorerUrl("address", "0x123"), RangeError);
  assert.throws(() => explorerUrl("address", "0x" + "0".repeat(39)), RangeError);
  assert.throws(() => explorerUrl("address", "0x" + "0".repeat(41)), RangeError);
  assert.throws(() => explorerUrl("address", "0x" + "z".repeat(40)), RangeError);
  assert.throws(() => explorerUrl("address", 123), RangeError);
});

test("rejects invalid block numbers with RangeError", () => {
  assert.throws(() => explorerUrl("block", -1), RangeError);
  assert.throws(() => explorerUrl("block", -1n), RangeError);
  assert.throws(() => explorerUrl("block", 1.5), RangeError);
  assert.throws(() => explorerUrl("block", NaN), RangeError);
  assert.throws(() => explorerUrl("block", Infinity), RangeError);
  assert.throws(() => explorerUrl("block", "100"), RangeError);
  assert.throws(() => explorerUrl("block", null), RangeError);
});

test("rejects unknown kind with TypeError", () => {
  for (const badKind of ["token", "contract", "user", "", null, undefined, 123]) {
    assert.throws(() => explorerUrl(badKind, 0), TypeError);
  }
});
