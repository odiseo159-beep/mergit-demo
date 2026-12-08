feat/format-deadline
const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function formatDeadline(seconds) {
  if (typeof seconds !== "number" && typeof seconds !== "bigint") {
    throw new TypeError("seconds must be a number or bigint");
  }

  if (typeof seconds === "number" && !Number.isInteger(seconds)) {
    throw new RangeError("seconds must be a whole number");
  }

  if (seconds < 0) {
    throw new RangeError("seconds cannot be negative");
  }

  const date = new Date(Number(seconds) * 1000);

  if (Number.isNaN(date.getTime())) {
    throw new RangeError("seconds is outside the supported date range");
  }

  const parts = Object.fromEntries(
    formatter.formatToParts(date).map(({ type, value }) => [type, value])
  );

  return `${parts.month} ${parts.day}, ${parts.year}, ${parts.hour}:${parts.minute} UTC`;
=======
// Turns an escrow deadline (Unix seconds) into the date people read on a
// receipt: "Dec 5, 2026, 05:14 UTC". Always UTC, whatever the machine's
// time zone. The chain stores deadlines as bigint, so both number and
// bigint are accepted.

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * @param {number|bigint} seconds deadline in Unix seconds
 * @returns {string}
 */
export function formatDeadline(seconds) {
  if (typeof seconds !== "number" && typeof seconds !== "bigint") {
    throw new TypeError("seconds must be a number or a bigint");
  }
  if (typeof seconds === "number" && !Number.isInteger(seconds)) {
    throw new RangeError("seconds must be a whole number");
  }
  if (seconds < 0) throw new RangeError("seconds cannot be negative");

  const date = new Date(Number(seconds) * 1000);
  if (Number.isNaN(date.getTime())) throw new RangeError("seconds out of range");

  const month = MONTHS[date.getUTCMonth()];
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  const hours = String(date.getUTCHours()).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");

  return `${month} ${day}, ${year}, ${hours}:${minutes} UTC`;
main
}
