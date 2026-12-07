// Formats a Markdown table of protocol fees and developer payouts for a list of bounty amounts.

import { split } from "./split.js";

const HEADER = "| Amount (wei) | Fee (wei) | Payout (wei) |";
const SEPARATOR = "|---|---|---|";

/**
 * Renders a Markdown table of amounts, protocol fees, and developer payouts in wei.
 * @param {bigint[]} amounts gross bounty amounts in wei
 * @param {number} feeBps protocol fee in basis points
 * @returns {string}
 */
export function feeTable(amounts, feeBps) {
  if (!Array.isArray(amounts)) {
    throw new TypeError("amounts must be an array");
  }

  const lines = [HEADER, SEPARATOR];
  for (const amount of amounts) {
    const { payout, fee } = split(amount, feeBps);
    lines.push(`| ${amount} | ${fee} | ${payout} |`);
  }
  return lines.join("\n");
}
