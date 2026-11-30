// deadlineFrom: calculates a bounty deadline as a bigint of seconds.

const SECONDS_PER_DAY = 86400n;

/**
 * Calculates a bounty deadline as a bigint of seconds.
 * @param {number} days - Integer from 1 to 365
 * @param {number|bigint} nowSeconds - Non-negative integer
 * @returns {bigint} Deadline in seconds
 */
export function deadlineFrom(days, nowSeconds) {
  if (typeof days !== "number" || !Number.isInteger(days) || days < 1 || days > 365) {
    throw new RangeError("deadlineFrom: days must be an integer from 1 to 365");
  }

  if (
    (typeof nowSeconds !== "number" && typeof nowSeconds !== "bigint") ||
    (typeof nowSeconds === "number" && (!Number.isInteger(nowSeconds) || nowSeconds < 0)) ||
    (typeof nowSeconds === "bigint" && nowSeconds < 0n)
  ) {
    throw new RangeError("deadlineFrom: nowSeconds must be a non-negative integer");
  }

  return BigInt(nowSeconds) + BigInt(days) * SECONDS_PER_DAY;
}
