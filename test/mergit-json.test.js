import { test } from "node:test";
import assert from "node:assert/strict";
import { validateMergitJson } from "../src/mergit-json.js";

const VALID_ADDR = "0x23E8541dA96158d342477D694274E27639807686";
const VALID_ADDR_2 = "0x0000000000000000000000000000000000000001";

test("validateMergitJson returns empty array for valid configuration", () => {
  const config = {
    wallets: { "odiseo159-beep": VALID_ADDR }
  };
  assert.deepEqual(validateMergitJson(config), []);
});

test("validateMergitJson accepts valid funders and empty object", () => {
  assert.deepEqual(validateMergitJson({}), []);
  assert.deepEqual(validateMergitJson({ funders: [VALID_ADDR, VALID_ADDR_2] }), []);
  assert.deepEqual(validateMergitJson({
    wallets: { "alice": VALID_ADDR },
    funders: [VALID_ADDR_2]
  }), []);
});

test("validateMergitJson reports non-plain object config", () => {
  assert.equal(validateMergitJson(null).length > 0, true);
  assert.equal(validateMergitJson(undefined).length > 0, true);
  assert.equal(validateMergitJson("string").length > 0, true);
  assert.equal(validateMergitJson(123).length > 0, true);
  assert.equal(validateMergitJson([]).length > 0, true);
});

test("validateMergitJson reports unknown keys", () => {
  const problems = validateMergitJson({ extraKey: 1, foo: "bar" });
  assert.equal(problems.length, 2);
  assert.equal(problems.some(p => p.includes("extraKey")), true);
  assert.equal(problems.some(p => p.includes("foo")), true);
});

test("validateMergitJson validates login rules", () => {
  // Starts with hyphen
  assert.equal(validateMergitJson({ wallets: { "-bad": VALID_ADDR } }).length > 0, true);
  // Ends with hyphen
  assert.equal(validateMergitJson({ wallets: { "bad-": VALID_ADDR } }).length > 0, true);
  // Double hyphen
  assert.equal(validateMergitJson({ wallets: { "bad--user": VALID_ADDR } }).length > 0, true);
  // Too long (> 39 chars)
  assert.equal(validateMergitJson({ wallets: { ["a".repeat(40)]: VALID_ADDR } }).length > 0, true);
  // Special characters
  assert.equal(validateMergitJson({ wallets: { "bad@user": VALID_ADDR } }).length > 0, true);
  // Valid single char login
  assert.deepEqual(validateMergitJson({ wallets: { "a": VALID_ADDR } }), []);
  // Valid 39 char login
  assert.deepEqual(validateMergitJson({ wallets: { ["a".repeat(39)]: VALID_ADDR } }), []);
});

test("validateMergitJson validates address format in wallets", () => {
  const problems = validateMergitJson({ wallets: { "alice": "0x123", "bob": "not-an-address" } });
  assert.equal(problems.length, 2);
});

test("validateMergitJson validates funders array and elements", () => {
  assert.equal(validateMergitJson({ funders: "not an array" }).length > 0, true);
  assert.equal(validateMergitJson({ funders: [VALID_ADDR, "0xbad"] }).length, 1);
});

test("validateMergitJson reports every problem and never throws", () => {
  const messy = {
    wallets: { "-invalid": "0x123" },
    funders: ["bad-address"],
    badKey: true
  };
  const problems = validateMergitJson(messy);
  assert.equal(problems.length, 4); // unknown key, invalid login, invalid wallet addr, invalid funder addr
});
