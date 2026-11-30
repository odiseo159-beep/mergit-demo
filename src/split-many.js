import { split } from "./split.js";

export function splitMany(amounts, feeBps) {
  if (!Array.isArray(amounts)) {
    throw new TypeError("amounts must be an array");
  }

  const items = [];
  let totalPayout = 0n;
  let totalFee = 0n;

  for (const amount of amounts) {
    const res = split(amount, feeBps);
    items.push(res);
    totalPayout += res.payout;
    totalFee += res.fee;
  }

  return { items, totalPayout, totalFee };
}
