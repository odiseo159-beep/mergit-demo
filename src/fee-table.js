import { split } from "./split.js";

/**
 * Builds a Markdown table of fees and payouts.
 * @param {bigint[]} amounts
 * @param {number} feeBps
 * @returns {string}
 */
export function feeTable(amounts, feeBps) {
  if (!Array.isArray(amounts)) {
    throw new TypeError("amounts must be an array");
  }
  const lines = [
    "| Amount (wei) | Fee (wei) | Payout (wei) |",
    "|---|---|---|"
  ];
  for (const amt of amounts) {
    const { payout, fee } = split(amt, feeBps);
    lines.push(`| ${amt} | ${fee} | ${payout} |`);
  }
  return lines.join("\n");
}
