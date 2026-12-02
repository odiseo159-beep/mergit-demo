// Builds the GIWA Sepolia explorer link that receipts point to.
// explorerUrl("tx", hash), explorerUrl("address", address), explorerUrl("block", number).

const BASE = "https://sepolia-explorer.giwa.io";
const TX_HASH = /^0x[0-9a-fA-F]{64}$/;
const ADDRESS = /^0x[0-9a-fA-F]{40}$/;

/**
 * @param {"tx" | "address" | "block"} kind
 * @param {string | number | bigint} value a tx hash, an address or a block number
 * @returns {string}
 */
export function explorerUrl(kind, value) {
  if (kind === "tx") {
    if (typeof value !== "string" || !TX_HASH.test(value)) {
      throw new RangeError("a tx hash is 0x plus 64 hex characters");
    }
    return `${BASE}/tx/${value.toLowerCase()}`;
  }
  if (kind === "address") {
    if (typeof value !== "string" || !ADDRESS.test(value)) {
      throw new RangeError("an address is 0x plus 40 hex characters");
    }
    return `${BASE}/address/${value.toLowerCase()}`;
  }
  if (kind === "block") {
    const ok =
      (typeof value === "number" && Number.isInteger(value) && value >= 0) ||
      (typeof value === "bigint" && value >= 0n);
    if (!ok) throw new RangeError("a block is a whole number, 0 or more");
    return `${BASE}/block/${value}`;
  }
  throw new TypeError(`unknown kind: ${String(kind)}`);
}
