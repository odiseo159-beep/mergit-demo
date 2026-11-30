import { test } from "node:test";
import assert from "node:assert/strict";
import { split } from "../src/split.js";

// Deterministic Mulberry32 seeded PRNG
function createRng(seed = 1337) {
  let s = seed >>> 0;
  function nextUint32() {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return (t ^ (t >>> 14)) >>> 0;
  }

  return {
    nextFee() {
      // 0 to 500
      return nextUint32() % 501;
    },
    nextAmount(maxAmount = 10n ** 24n) {
      // 0 to 10^24 wei
      const high = BigInt(nextUint32());
      const mid = BigInt(nextUint32());
      const low = BigInt(nextUint32());
      const combined = (high << 64n) | (mid << 32n) | low;
      return combined % (maxAmount + 1n);
    }
  };
}

test("fuzz split across 10,000 pairs with fixed seed", () => {
  const rng = createRng(1337);
  const MAX_AMOUNT = 10n ** 24n;

  for (let i = 0; i < 10_000; i++) {
    const amount = rng.nextAmount(MAX_AMOUNT);
    const feeBps = rng.nextFee();

    const { payout, fee } = split(amount, feeBps);

    assert.equal(payout + fee, amount, `sum invariant violated at i=${i}`);
    assert.ok(payout >= 0n, `negative payout at i=${i}`);
    assert.ok(fee * 10000n <= amount * BigInt(feeBps), `fee exceeds ceiling at i=${i}`);
  }
});
