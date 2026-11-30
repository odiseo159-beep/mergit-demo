// timeLeft: returns human-readable duration until a bounty deadline.

const SECONDS_PER_DAY = 86400;
const SECONDS_PER_HOUR = 3600;
const SECONDS_PER_MINUTE = 60;

/**
 * Returns how long a bounty stays open, formatted for humans.
 * @param {number} deadline - Unix timestamp in seconds
 * @param {number} now - Unix timestamp in seconds
 * @returns {string} Human-readable duration or "expired"
 */
export function timeLeft(deadline, now) {
  if (
    typeof deadline !== "number" ||
    typeof now !== "number" ||
    !Number.isInteger(deadline) ||
    !Number.isInteger(now) ||
    deadline < 0 ||
    now < 0
  ) {
    throw new RangeError("timeLeft: arguments must be non-negative integers");
  }

  if (now > deadline) {
    return "expired";
  }

  const diff = deadline - now;

  if (diff >= SECONDS_PER_DAY) {
    const days = Math.floor(diff / SECONDS_PER_DAY);
    const hours = Math.floor((diff % SECONDS_PER_DAY) / SECONDS_PER_HOUR);
    return `${days}d ${hours}h`;
  }

  if (diff >= SECONDS_PER_HOUR) {
    const hours = Math.floor(diff / SECONDS_PER_HOUR);
    const minutes = Math.floor((diff % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE);
    return `${hours}h ${minutes}m`;
  }

  if (diff >= SECONDS_PER_MINUTE) {
    const minutes = Math.floor(diff / SECONDS_PER_MINUTE);
    return `${minutes}m`;
  }

  return "<1m";
}
