// Turns an escrow deadline into the date printed on a receipt.
// The chain stores seconds as bigint; the formatter always emits UTC.

const MAX_DEADLINE_SECONDS = 8640000000000;

/**
 * @param {number | bigint} seconds Unix seconds, whole and non-negative
 * @returns {string} e.g. "Dec 5, 2026, 05:14 UTC"
 */
export function formatDeadline(seconds) {
  if (typeof seconds !== "number" && typeof seconds !== "bigint") {
    throw new TypeError("seconds must be a number or bigint");
  }

  let value;
  if (typeof seconds === "bigint") {
    if (seconds < 0n || seconds > BigInt(MAX_DEADLINE_SECONDS)) {
      throw new RangeError("seconds must be a non-negative whole number");
    }
    value = Number(seconds);
  } else {
    if (!Number.isInteger(seconds) || seconds < 0 || seconds > MAX_DEADLINE_SECONDS) {
      throw new RangeError("seconds must be a non-negative whole number");
    }
    value = seconds;
  }

  const date = new Date(value * 1000);
  const stamp = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);

  return `${stamp} UTC`;
}
