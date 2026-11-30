import { test } from "node:test";
import assert from "node:assert/strict";
import { explorerUrl } from "../src/explorer-url.js";

const HASH = "0x" + "31".repeat(32); // exactly 64 hex characters
const HASH_UPPER = "0x" + "31".repeat(32).toUpperCase(); // exactly 64 hex characters, uppercase

test("builds a tx link and lowercases the hash", () => {
  assert.equal(
    explorerUrl("tx", HASH_UPPER),
    `https://sepolia-explorer.giwa.io/tx/${HASH_UPPER.toLowerCase()}`
  );
});

test("builds an address link and lowercases it", () => {
  const address = "0x" + "ab".repeat(20).toUpperCase(); // exactly 40 hex characters, uppercase
  assert.equal(
    explorerUrl("address", address),
    `https://sepolia-explorer.giwa.io/address/${address.toLowerCase()}`
  );
});

test("builds a block link from a number", () => {
  assert.equal(explorerUrl("block", 12345), "https://sepolia-explorer.giwa.io/block/12345");
});

test("builds a block link from a bigint", () => {
  assert.equal(explorerUrl("block", 12345n), "https://sepolia-explorer.giwa.io/block/12345");
});

test("block 0 is allowed", () => {
  assert.equal(explorerUrl("block", 0), "https://sepolia-explorer.giwa.io/block/0");
  assert.equal(explorerUrl("block", 0n), "https://sepolia-explorer.giwa.io/block/0");
});

test("rejects a bad tx hash", () => {
  for (const bad of ["0x123", "3154df", "0x" + "a".repeat(63), "0x" + "g".repeat(64), "0x" + "a".repeat(65)]) {
    assert.throws(() => explorerUrl("tx", bad), RangeError);
  }
});

test("rejects a non-string tx hash", () => {
  for (const bad of [123n, 123, null, undefined, {}]) {
    assert.throws(() => explorerUrl("tx", bad), RangeError);
  }
});

test("rejects a bad address", () => {
  for (const bad of ["0x123", "557ca3ba", "0x" + "a".repeat(39), "0x" + "a".repeat(41)]) {
    assert.throws(() => explorerUrl("address", bad), RangeError);
  }
});

test("rejects a non-integer or negative block", () => {
  for (const bad of [1.5, -1, -1n, "123", null, undefined]) {
    assert.throws(() => explorerUrl("block", bad), RangeError);
  }
});

test("rejects an unknown kind", () => {
  for (const bad of ["hash", "TX", "", null, undefined, 42]) {
    assert.throws(() => explorerUrl(bad, "0x" + "a".repeat(64)), TypeError);
  }
});
