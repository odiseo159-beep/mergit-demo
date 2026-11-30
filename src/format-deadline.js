// Turns an escrow deadline (Unix seconds) into the date people read on a receipt:
// formatDeadline(1796447642) === "Dec 5, 2026, 05:14 UTC". Always UTC,
// whatever the machine's time zone. Hours and minutes have two digits.

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * @param {number|bigint} seconds whole, non-negative Unix seconds
 * @returns {string} like "Dec 5, 2026, 05:14 UTC"
 */
export function formatDeadline(seconds) {
  if (typeof seconds !== "number" && typeof seconds !== "bigint") {
    throw new TypeError("seconds must be a number or a bigint");
  }
  if (typeof seconds === "number" && !Number.isInteger(seconds)) {
    throw new RangeError("seconds must be a whole number");
  }
  if (seconds < 0) throw new RangeError("seconds cannot be negative");

  const d = new Date(Number(seconds) * 1000);
  const pad = (n) => String(n).padStart(2, "0");
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}, ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())} UTC`;
}
