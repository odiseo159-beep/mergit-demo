// Formats how much time remains until a bounty's deadline.

const SECONDS_PER_MINUTE = 60n;
const SECONDS_PER_HOUR = 3600n;
const SECONDS_PER_DAY = 86400n;

/**
 * Validates that a timestamp argument is a non-negative integer (`number` or `bigint`)
 * and normalizes it to a `bigint`.
 * @param {number | bigint} value
 * @param {string} name
 * @returns {bigint}
 */
function toNonNegativeSeconds(value, name) {
  if (typeof value === "bigint") {
    if (value < 0n) {
      throw new RangeError(`${name} must be a non-negative integer`);
    }
    return value;
  }
  if (typeof value === "number" && Number.isInteger(value) && value >= 0) {
    return BigInt(value);
  }
  throw new RangeError(`${name} must be a non-negative integer`);
}

/**
 * Formats how long a bounty stays open given its deadline and current time in seconds.
 * @param {number | bigint} deadline deadline in seconds (non-negative integer)
 * @param {number | bigint} now current time in seconds (non-negative integer)
 * @returns {string}
 */
export function timeLeft(deadline, now) {
  const deadlineSec = toNonNegativeSeconds(deadline, "deadline");
  const nowSec = toNonNegativeSeconds(now, "now");

  if (nowSec > deadlineSec) {
    return "expired";
  }

  const diff = deadlineSec - nowSec;

  if (diff < SECONDS_PER_MINUTE) {
    return "<1m";
  }
  if (diff < SECONDS_PER_HOUR) {
    return `${diff / SECONDS_PER_MINUTE}m`;
  }
  if (diff < SECONDS_PER_DAY) {
    const hours = diff / SECONDS_PER_HOUR;
    const minutes = (diff % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE;
    return `${hours}h ${minutes}m`;
  }

  const days = diff / SECONDS_PER_DAY;
  const hours = (diff % SECONDS_PER_DAY) / SECONDS_PER_HOUR;
  return `${days}d ${hours}h`;
}
