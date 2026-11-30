// explorerUrl: builds the GIWA Sepolia explorer link that receipts point to.

const BASE_URL = "https://sepolia-explorer.giwa.io";

const TX_REGEX = /^0x[0-9a-fA-F]{64}$/;
const ADDR_REGEX = /^0x[0-9a-fA-F]{40}$/;

/**
 * Builds the GIWA Sepolia explorer link for a tx, an address or a block.
 * @param {string} kind - "tx" | "address" | "block"
 * @param {string|number|bigint} value - hash, address, or block number
 * @returns {string} URL
 */
export function explorerUrl(kind, value) {
  if (kind !== "tx" && kind !== "address" && kind !== "block") {
    throw new TypeError(`explorerUrl: unknown kind "${kind}"`);
  }

  if (kind === "tx") {
    if (typeof value !== "string" || !TX_REGEX.test(value)) {
      throw new RangeError("explorerUrl: tx hash must be 0x followed by 64 hex characters");
    }
    return `${BASE_URL}/tx/${value.toLowerCase()}`;
  }

  if (kind === "address") {
    if (typeof value !== "string" || !ADDR_REGEX.test(value)) {
      throw new RangeError("explorerUrl: address must be 0x followed by 40 hex characters");
    }
    return `${BASE_URL}/address/${value.toLowerCase()}`;
  }

  if (kind === "block") {
    if (typeof value === "number") {
      if (!Number.isInteger(value) || value < 0) {
        throw new RangeError("explorerUrl: block number must be a whole number >= 0");
      }
    } else if (typeof value === "bigint") {
      if (value < 0n) {
        throw new RangeError("explorerUrl: block number must be a whole number >= 0");
      }
    } else {
      throw new RangeError("explorerUrl: block number must be a number or bigint");
    }
    return `${BASE_URL}/block/${value}`;
  }
}
