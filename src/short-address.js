// shortAddress: returns the short form of an EVM address for display.

const ADDRESS_REGEX = /^0x[0-9a-fA-F]{40}$/;

/**
 * Shortens an EVM address to 6 chars + ellipsis + 4 chars.
 * @param {string} address - Full EVM address (0x followed by 40 hex characters)
 * @returns {string} Shortened address string (e.g. "0x23E8…7686")
 */
export function shortAddress(address) {
  if (typeof address !== "string" || !ADDRESS_REGEX.test(address)) {
    throw new TypeError("shortAddress: address must be 0x followed by 40 hex characters");
  }

  return `${address.slice(0, 6)}\u2026${address.slice(-4)}`;
}
