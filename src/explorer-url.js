const BASE_URL = "https://sepolia-explorer.giwa.io";

/**
 * Builds the GIWA Sepolia explorer link for a transaction hash, address, or block number.
 *
 * @param {"tx" | "address" | "block"} kind
 * @param {string | number | bigint} value
 * @returns {string}
 */
export function explorerUrl(kind, value) {
  if (kind !== "tx" && kind !== "address" && kind !== "block") {
    throw new TypeError(`unknown kind: ${kind}`);
  }

  if (kind === "tx") {
    if (typeof value !== "string" || !/^0x[0-9a-fA-F]{64}$/.test(value)) {
      throw new RangeError("tx hash must be 0x followed by 64 hex characters");
    }
    return `${BASE_URL}/tx/${value.toLowerCase()}`;
  }

  if (kind === "address") {
    if (typeof value !== "string" || !/^0x[0-9a-fA-F]{40}$/.test(value)) {
      throw new RangeError("address must be 0x followed by 40 hex characters");
    }
    return `${BASE_URL}/address/${value.toLowerCase()}`;
  }

  if (kind === "block") {
    if (typeof value === "number") {
      if (!Number.isInteger(value) || value < 0) {
        throw new RangeError("block must be a whole number >= 0");
      }
    } else if (typeof value === "bigint") {
      if (value < 0n) {
        throw new RangeError("block must be a whole number >= 0");
      }
    } else {
      throw new RangeError("block must be a whole number >= 0");
    }
    return `${BASE_URL}/block/${value}`;
  }
}
