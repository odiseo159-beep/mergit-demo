import { test } from "node:test";
import assert from "node:assert/strict";
import { split } from "../src/split.js";

function makeRng(seed) {
  let s = seed >>> 0;
  return function() {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

test("fuzz split with 10,000 seeded random pairs", () => {
  const rng = makeRng(133742);
  const MAX_WEI = 10n ** 24n;

  for (let i = 0; i < 10000; i++) {
    // Generate amount in [0, 10^24]
    // 3 blocks of 32-bit randoms shifted gives up to 96 bits > 10^24 (approx 80 bits)
    const b1 = BigInt(Math.floor(rng() * 4294967296));
    const b2 = BigInt(Math.floor(rng() * 4294967296));
    const b3 = BigInt(Math.floor(rng() * 4294967296));
    const raw = (b1 << 64n) | (b2 << 32n) | b3;
    const amount = raw % (MAX_WEI + 1n);

    // Fee from 0 to 500 bps (0 to 5%)
    const feeBps = Math.floor(rng() * 501);

    const { payout, fee } = split(amount, feeBps);

    assert.equal(payout + fee, amount, `payout + fee != amount at iter ${i}`);
    assert.ok(payout >= 0n, `payout negative at iter ${i}`);
    assert.ok(fee * 10000n <= amount * BigInt(feeBps), `fee exceeds bps at iter ${i}`);
  }
});
