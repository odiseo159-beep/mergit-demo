// feeTable: a Markdown table of what each bounty pays, using split.

import { split } from "./split.js";

/**
 * Builds a Markdown table of fee and payout for each amount.
 * @param {bigint[]} amounts - Array of amounts in wei
 * @param {number} feeBps - Protocol fee in basis points
 * @returns {string} Markdown table joined with \n (no trailing newline)
 */
export function feeTable(amounts, feeBps) {
  if (!Array.isArray(amounts)) {
    throw new TypeError("feeTable: amounts must be an array");
  }

  // Validate feeBps using split
  split(0n, feeBps);

  const lines = [
    "| Amount (wei) | Fee (wei) | Payout (wei) |",
    "|---|---|---|"
  ];

  for (const amount of amounts) {
    const { payout, fee } = split(amount, feeBps);
    lines.push(`| ${amount} | ${fee} | ${payout} |`);
  }

  return lines.join("\n");
}
