// Builds the GIWA Sepolia explorer link shown on bounty receipts.

const HASH_PATTERN = /^0x[0-9a-fA-F]{64}$/;
const ADDRESS_PATTERN = /^0x[0-9a-fA-F]{40}$/;
const BASE_URL = "https://sepolia-explorer.giwa.io";

/**
 * Builds a GIWA Sepolia explorer link for a transaction, an address or a block.
 * @param {"tx"|"address"|"block"} kind what the link points at
 * @param {string|number|bigint} value the hash, address or block number
 * @returns {string} the explorer URL, hashes and addresses lowercased
 */
export function explorerUrl(kind, value) {
  switch (kind) {
    case "tx": {
      if (typeof value !== "string" || !HASH_PATTERN.test(value)) {
        throw new RangeError("value must be a 0x-prefixed 64 hex character transaction hash");
      }
      return `${BASE_URL}/tx/${value.toLowerCase()}`;
    }
    case "address": {
      if (typeof value !== "string" || !ADDRESS_PATTERN.test(value)) {
        throw new RangeError("value must be a 0x-prefixed 40 hex character address");
      }
      return `${BASE_URL}/address/${value.toLowerCase()}`;
    }
    case "block": {
      const isWhole = (typeof value === "number" && Number.isInteger(value)) || typeof value === "bigint";
      if (!isWhole || value < 0) {
        throw new RangeError("value must be a whole number greater than or equal to 0");
      }
      return `${BASE_URL}/block/${value.toString()}`;
    }
    default:
      throw new TypeError(`unknown kind: ${String(kind)}`);
  }
}
