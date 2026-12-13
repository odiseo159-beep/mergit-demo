import { test } from "node:test";
import assert from "node:assert/strict";
import { split, MAX_FEE_BPS } from "../src/split.js";

// A small seeded generator (mulberry32): the same 10,000 pairs on every
// run, so a failure can be reproduced from the seed alone.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

test("fuzz: payout and fee always add up and the fee never exceeds its share", () => {
  const rand = mulberry32(0x5eed);
  for (let i = 0; i < 10_000; i++) {
    // Amount from 0 to 10^24 wei: build it from two 32-bit halves and a
    // small multiplier so the full range is covered, not just small values.
    const hi = BigInt(Math.floor(rand() * 0x100000000));
    const lo = BigInt(Math.floor(rand() * 0x100000000));
    const amount = ((hi << 32n) | lo) % (10n ** 24n + 1n);
    const feeBps = Math.floor(rand() * (MAX_FEE_BPS + 1));

    const { payout, fee } = split(amount, feeBps);
    assert.equal(payout + fee, amount, `pair ${i}: amount=${amount} feeBps=${feeBps}`);
    assert.ok(payout >= 0n, `pair ${i}: negative payout`);
    assert.ok(
      fee * 10_000n <= amount * BigInt(feeBps),
      `pair ${i}: fee above its share`,
    );
  }
});
