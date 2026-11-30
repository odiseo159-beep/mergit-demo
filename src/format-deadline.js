const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * Formats a Unix escrow deadline in UTC as "Mon D, YYYY, HH:MM UTC".
 * @param {number|bigint} seconds
 * @returns {string}
 */
export function formatDeadline(seconds) {
  if (typeof seconds !== "number" && typeof seconds !== "bigint") {
    throw new TypeError("seconds must be a number or a bigint");
  }
  if (typeof seconds === "number") {
    if (!Number.isInteger(seconds) || seconds < 0) {
      throw new RangeError("seconds must be a non-negative whole number");
    }
  } else {
    if (seconds < 0n) {
      throw new RangeError("seconds must be non-negative");
    }
  }

  const ms = Number(seconds) * 1000;
  const d = new Date(ms);
  const m = MONTHS[d.getUTCMonth()];
  const day = d.getUTCDate();
  const year = d.getUTCFullYear();
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${m} ${day}, ${year}, ${hh}:${mm} UTC`;
}
