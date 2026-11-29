/**
 * Returns a shortened representation of an Ethereum address.
 * The format is the first 6 characters, an ellipsis (U+2026), and the last 4 characters.
 *
 * @param {string} address - A full Ethereum address (0x followed by 40 hex chars).
 * @returns {string}
 * @throws {TypeError} If the input is not a string or does not match the full address format.
 */
export function shortAddress(address) {
  if (typeof address !== "string") throw new TypeError("address must be a string");
  if (!/^0x[0-9a-fA-F]{40}$/.test(address))
    throw new TypeError("address must be a full 0x-prefixed hex string of length 42");
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}