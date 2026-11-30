// splitMany: splits a batch of bounties and adds them up.

import { split } from "./split.js";

/**
 * Splits a list of bounties with split and adds them up.
 * @param {bigint[]} amounts - List of bounty amounts in wei
 * @param {number} feeBps - Protocol fee in basis points
 * @returns {{ items: { payout: bigint, fee: bigint }[], totalPayout: bigint, totalFee: bigint }}
 */
export function splitMany(amounts, feeBps) {
  if (!Array.isArray(amounts)) {
    throw new TypeError("splitMany: amounts must be an array");
  }

  // Validate feeBps using split
  split(0n, feeBps);

  const items = [];
  let totalPayout = 0n;
  let totalFee = 0n;

  for (const amount of amounts) {
    const item = split(amount, feeBps);
    items.push(item);
    totalPayout += item.payout;
    totalFee += item.fee;
  }

  return { items, totalPayout, totalFee };
}
