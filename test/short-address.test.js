import { test } from "node:test";
import assert from "node:assert/strict";
import { shortAddress } from "../src/short-address.js";

const VALID_ADDR = "0x23E8541dA96158d342477D694274E27639807686";

test("shortAddress formats sample address correctly with ellipsis", () => {
  assert.equal(shortAddress(VALID_ADDR), "0x23E8\u20267686");
});

test("shortAddress preserves letter case of the first 6 and last 4 characters", () => {
  const allLower = "0x" + "a".repeat(40);
  assert.equal(shortAddress(allLower), "0xaaaa\u2026aaaa");

  const allUpper = "0x" + "F".repeat(40);
  assert.equal(shortAddress(allUpper), "0xFFFF\u2026FFFF");

  const mixed = "0xAbCdEf123456789012345678901234567890aBcD";
  assert.equal(shortAddress(mixed), "0xAbCd\u2026aBcD");
});

test("shortAddress handles zero address correctly", () => {
  const zeroAddr = "0x" + "0".repeat(40);
  assert.equal(shortAddress(zeroAddr), "0x0000\u20260000");
});

test("shortAddress throws TypeError for non-string values", () => {
  assert.throws(() => shortAddress(null), TypeError);
  assert.throws(() => shortAddress(undefined), TypeError);
  assert.throws(() => shortAddress(123), TypeError);
  assert.throws(() => shortAddress(0x123), TypeError);
  assert.throws(() => shortAddress(BigInt(123)), TypeError);
  assert.throws(() => shortAddress({}), TypeError);
  assert.throws(() => shortAddress([]), TypeError);
  assert.throws(() => shortAddress(true), TypeError);
  assert.throws(() => shortAddress(false), TypeError);
  assert.throws(() => shortAddress(Symbol("addr")), TypeError);
});

test("shortAddress throws TypeError for missing 0x prefix", () => {
  const noPrefix = "23E8541dA96158d342477D694274E27639807686";
  assert.throws(() => shortAddress(noPrefix), TypeError);
  assert.throws(() => shortAddress("1x" + "a".repeat(40)), TypeError);
});

test("shortAddress throws TypeError for invalid lengths", () => {
  assert.throws(() => shortAddress(""), TypeError);
  assert.throws(() => shortAddress("0x"), TypeError);
  assert.throws(() => shortAddress("0x123"), TypeError);
  assert.throws(() => shortAddress("0x" + "a".repeat(39)), TypeError);
  assert.throws(() => shortAddress("0x" + "a".repeat(41)), TypeError);
  assert.throws(() => shortAddress("0x" + "a".repeat(64)), TypeError);
});

test("shortAddress throws TypeError for non-hex characters", () => {
  assert.throws(() => shortAddress("0x" + "a".repeat(39) + "g"), TypeError);
  assert.throws(() => shortAddress("0x" + "a".repeat(39) + "z"), TypeError);
  assert.throws(() => shortAddress("0x" + "a".repeat(39) + " "), TypeError);
  assert.throws(() => shortAddress(" 0x" + "a".repeat(40)), TypeError);
  assert.throws(() => shortAddress("0x" + "a".repeat(40) + " "), TypeError);
});
