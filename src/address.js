/**
 * Checks whether a string is a valid EVM address (42-char hex string starting with 0x).
 * Never throws.
 * @param {unknown} text
 * @returns {boolean}
 */
export function isAddress(text) {
  if (typeof text !== "string") return false;
  return /^0x[0-9a-fA-F]{40}$/.test(text);
}
