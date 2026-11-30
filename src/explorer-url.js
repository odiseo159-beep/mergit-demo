const BASE_URL = "https://sepolia-explorer.giwa.io";

/**
 * Builds the GIWA Sepolia explorer link for a tx, address, or block.
 * @param {string} kind
 * @param {string|number|bigint} value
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
    const isNum = typeof value === "number" && Number.isInteger(value) && value >= 0;
    const isBig = typeof value === "bigint" && value >= 0n;
    if (!isNum && !isBig) {
      throw new RangeError("block must be a whole number >= 0 (number or bigint)");
    }
    return `${BASE_URL}/block/${value}`;
  }
}
