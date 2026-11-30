export function formatDeadline(seconds) {
  if (typeof seconds !== 'number' && typeof seconds !== 'bigint') {
    throw new TypeError('seconds must be a number or bigint');
  }
  const sec = Number(seconds);
  if (!Number.isInteger(sec) || sec < 0) {
    throw new RangeError('seconds must be a non-negative whole number');
  }
  
  const d = new Date(sec * 1000);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const m = months[d.getUTCMonth()];
  const day = d.getUTCDate();
  const y = d.getUTCFullYear();
  const hr = String(d.getUTCHours()).padStart(2, '0');
  const min = String(d.getUTCMinutes()).padStart(2, '0');
  
  return `${m} ${day}, ${y}, ${hr}:${min} UTC`;
}
