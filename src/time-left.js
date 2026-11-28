/**
 * Formats how long a bounty stays open, written for people.
 * @param {number} deadline
 * @param {number} now
 * @returns {string}
 */
export function timeLeft(deadline, now) {
  if (!Number.isInteger(deadline) || !Number.isInteger(now) || deadline < 0 || now < 0) {
    throw new RangeError("deadline and now must be non-negative integers");
  }
  if (now > deadline) return "expired";
  const diff = deadline - now;
  if (diff >= 86400) {
    const d = Math.floor(diff / 86400);
    const h = Math.floor((diff % 86400) / 3600);
    return `${d}d ${h}h`;
  }
  if (diff >= 3600) {
    const h = Math.floor(diff / 3600);
    const m = Math.floor((diff % 3600) / 60);
    return `${h}h ${m}m`;
  }
  if (diff >= 60) {
    const m = Math.floor(diff / 60);
    return `${m}m`;
  }
  return "<1m";
}
