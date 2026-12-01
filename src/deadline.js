/**
 * Calculates a bounty deadline as a bigint of seconds.
 *
 * @param {number} days - Number of days from now (inclusive). Must be an integer between 1 and 365.
 * @param {number} nowSeconds - Current time in seconds since epoch. Must be a non‑negative integer.
 * @returns {bigint} The deadline timestamp in seconds as a bigint.
 *
 * @throws {RangeError} If `days` is not an integer in the range [1, 365] or if `nowSeconds`
 *                       is not a non‑negative integer.
 */
export function deadlineFrom(days, nowSeconds) {
  // Validate `days`
  if (!Number.isInteger(days) || days < 1 || days > 365) {
    throw new RangeError("days must be an integer between 1 and 365");
  }

  // Validate `nowSeconds`
  if (!Number.isInteger(nowSeconds) || nowSeconds < 0) {
    throw new RangeError("nowSeconds must be a non‑negative integer");
  }

  const SECONDS_PER_DAY = 86_400n;
  return BigInt(nowSeconds) + BigInt(days) * SECONDS_PER_DAY;
}