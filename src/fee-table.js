import { split } from "./split.js";
export function feeTable(amounts, feeBps) {
  if (!Array.isArray(amounts)) throw new TypeError("amounts must be an array");
  let res = "| Amount (wei) | Fee (wei) | Payout (wei) |\n|---|---|---|";
  for (const amt of amounts) {
    const s = split(amt, feeBps);
    res += `\n| ${amt} | ${s.fee} | ${s.payout} |`;
  }
  return res;
}
