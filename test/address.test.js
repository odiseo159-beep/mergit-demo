import { test } from "node:test";
import assert from "node:assert/strict";
import { isAddress } from "../src/address.js";

const VALID_ADDR = "0x23E8541dA96158d342477D694274E27639807686";

test("isAddress returns true for valid EVM address in any letter case", () => {
  assert.equal(isAddress(VALID_ADDR), true);
  assert.equal(isAddress(VALID_ADDR.toLowerCase()), true);
  assert.equal(isAddress(VALID_ADDR.toUpperCase().replace("0X", "0x")), true);
  assert.equal(isAddress("0x0000000000000000000000000000000000000000"), true);
});

test("isAddress returns false for wrong length", () => {
  assert.equal(isAddress(""), false);
  assert.equal(isAddress("0x"), false);
  assert.equal(isAddress("0x123"), false);
  assert.equal(isAddress("0x" + "a".repeat(39)), false);
  assert.equal(isAddress("0x" + "a".repeat(41)), false);
  assert.equal(isAddress("0x" + "a".repeat(64)), false);
});

test("isAddress returns false for missing 0x prefix", () => {
  const noPrefix = "23E8541dA96158d342477D694274E27639807686";
  assert.equal(isAddress(noPrefix), false);
  assert.equal(isAddress("1x" + "a".repeat(40)), false);
  assert.equal(isAddress("xx" + "a".repeat(40)), false);
});

test("isAddress returns false for non-hex characters", () => {
  assert.equal(isAddress("0x" + "a".repeat(39) + "g"), false);
  assert.equal(isAddress("0x" + "a".repeat(39) + "z"), false);
  assert.equal(isAddress("0x" + "a".repeat(39) + " "), false);
  assert.equal(isAddress(" 0x" + "a".repeat(40)), false);
  assert.equal(isAddress("0x" + "a".repeat(40) + " "), false);
});

test("isAddress returns false and never throws for non-string values", () => {
  assert.equal(isAddress(null), false);
  assert.equal(isAddress(undefined), false);
  assert.equal(isAddress(123), false);
  assert.equal(isAddress(0x23e8), false);
  assert.equal(isAddress(BigInt(123)), false);
  assert.equal(isAddress({}), false);
  assert.equal(isAddress([]), false);
  assert.equal(isAddress(true), false);
  assert.equal(isAddress(false), false);
  assert.equal(isAddress(Symbol("0x123")), false);
  assert.equal(isAddress(() => {}), false);
});
