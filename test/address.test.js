import { test } from "node:test";
import assert from "node:assert/strict";
import { isAddress } from "../src/address.js";

test("isAddress returns true for valid EVM addresses", () => {
  assert.equal(isAddress("0x23E8541dA96158d342477D694274E27639807686"), true);
  assert.equal(isAddress("0x0000000000000000000000000000000000000000"), true);
  assert.equal(isAddress("0xffffffffffffffffffffffffffffffffffffffff"), true);
  assert.equal(isAddress("0XFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF"), false); // strictly lowercase 0x
});

test("isAddress returns false for invalid cases and non-strings without throwing", () => {
  assert.equal(isAddress("0x23E8541dA96158d342477D694274E2763980768"), false); // 41 chars
  assert.equal(isAddress("0x23E8541dA96158d342477D694274E276398076866"), false); // 43 chars
  assert.equal(isAddress("23E8541dA96158d342477D694274E27639807686"), false); // missing 0x
  assert.equal(isAddress("0x23E8541dA96158d342477D694274E2763980768Z"), false); // invalid hex char
  assert.equal(isAddress(""), false);
  assert.equal(isAddress(null), false);
  assert.equal(isAddress(undefined), false);
  assert.equal(isAddress(123), false);
  assert.equal(isAddress({}), false);
});
