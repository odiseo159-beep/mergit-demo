// Turns a Unix-seconds escrow deadline into the date printed on a receipt.
// Always UTC, whatever the machine's time zone.

/**
 * @param {number|bigint} seconds whole, non-negative number of seconds
 * @returns {string} "Month Day, Year, HH:MM UTC"
 */
export function formatDeadline(seconds) {
  if (typeof seconds === "number") {
    if (!Number.isInteger(seconds)) throw new RangeError("seconds must be a whole number");
  } else if (typeof seconds !== "bigint") {
    throw new TypeError("seconds must be a number or bigint");
  }
  const n = BigInt(seconds);
  if (n < 0n) throw new RangeError("seconds cannot be negative");

  const d = new Date(Number(n * 1000n));
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(d);
  const get = (type) => parts.find((p) => p.type === type).value;
  return `${get("month")} ${get("day")}, ${get("year")}, ${get("hour")}:${get("minute")} UTC`;
}
