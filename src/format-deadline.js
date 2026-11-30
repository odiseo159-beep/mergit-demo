// formatDeadline: turns an escrow deadline (Unix seconds) into a human-readable UTC date.

/**
 * Formats a Unix-seconds deadline into a human-readable UTC string.
 * @param {number|bigint} seconds - Unix timestamp in seconds
 * @returns {string} e.g. "Dec 5, 2026, 05:14 UTC"
 */
export function formatDeadline(seconds) {
  if (typeof seconds !== 'number' && typeof seconds !== 'bigint') {
    throw new TypeError('formatDeadline: seconds must be a number or bigint');
  }
  if (typeof seconds === 'number') {
    if (!Number.isInteger(seconds)) {
      throw new RangeError('formatDeadline: seconds must be a whole number');
    }
    if (seconds < 0) {
      throw new RangeError('formatDeadline: seconds must not be negative');
    }
  } else {
    // bigint
    if (seconds < 0n) {
      throw new RangeError('formatDeadline: seconds must not be negative');
    }
  }

  const ms = typeof seconds === 'bigint' ? Number(seconds) * 1000 : seconds * 1000;
  const date = new Date(ms);

  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  const month = monthNames[date.getUTCMonth()];
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');

  return `${month} ${day}, ${year}, ${hours}:${minutes} UTC`;
}
