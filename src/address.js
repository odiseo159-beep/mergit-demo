// isAddress: says whether a string is an EVM address.

const ADDRESS_REGEX = /^0x[0-9a-fA-F]{40}$/;

/**
 * Checks whether a given value is a valid EVM address.
 * @param {unknown} text - Value to check
 * @returns {boolean} True if text is a valid EVM address, false otherwise. Never throws.
 */
export function isAddress(text) {
  if (typeof text !== "string") {
    return false;
  }
  return ADDRESS_REGEX.test(text);
}
