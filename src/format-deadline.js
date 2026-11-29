// Turns an escrow deadline (Unix seconds) into the date people read on a
// receipt: 1796447642 → "Dec 5, 2026, 05:14 UTC". Always UTC, so the receipt
// reads the same whatever the machine's time zone.

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * @param {number|bigint} seconds a whole, non-negative Unix time in seconds.
 *   The chain returns a bigint, so both a number and a bigint are accepted.
 * @returns {string}
 */
export function formatDeadline(seconds) {
  if (typeof seconds === "bigint") {
    if (seconds < 0n) throw new RangeError("seconds cannot be negative");
    seconds = Number(seconds);
  } else if (typeof seconds === "number") {
    if (!Number.isInteger(seconds)) throw new RangeError("seconds must be a whole number");
    if (seconds < 0) throw new RangeError("seconds cannot be negative");
  } else {
    throw new TypeError("seconds must be a number or a bigint");
  }

  const d = new Date(seconds * 1000);
  const month = MONTHS[d.getUTCMonth()];
  const day = d.getUTCDate();
  const year = d.getUTCFullYear();
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");

  return `${month} ${day}, ${year}, ${hh}:${mm} UTC`;
}
