import { test } from "node:test";
import assert from "node:assert/strict";
import { shortAddress } from "../src/short-address.js";

test("shortens a full address", () => {
  assert.equal(
    shortAddress("0x23E8541dA96158d342477D694274E27639807686"),
    "0x23E8…7686"
  );
});

test("throws TypeError for invalid addresses", () => {
  const badValues = [
    "0x123", // too short
    "0xGHIJKL1234567890abcdef1234567890abcdef12", // non‑hex chars
    "", // empty string
    null,
    undefined,
    12345,
  ];
  for (const bad of badValues) {
    assert.throws(() => shortAddress(bad), TypeError);
  }
});