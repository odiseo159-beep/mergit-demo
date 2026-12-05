// Builds a GIWA Sepolia explorer link for a tx hash, an address, or a block number.
// Receipts point to these so people can verify a payment on-chain.

const BASE = "https://sepolia-explorer.giwa.io";
const HEX_RE = {
  tx: /^0x[0-9a-f]{64}$/,
  address: /^0x[0-9a-f]{40}$/,
};

/**
 * @param {"tx"|"address"|"block"} kind what the link points at
 * @param {string|number|bigint} value the tx hash, address, or block number
 * @returns {string} an absolute URL on the GIWA Sepolia explorer
 */
export function explorerUrl(kind, value) {
  if (kind === "tx" || kind === "address") {
    if (typeof value !== "string") throw new RangeError(`${kind} must be a 0x-prefixed hex string`);
    const lower = value.toLowerCase();
    if (!HEX_RE[kind].test(lower)) throw new RangeError(`${kind} must be 0x plus ${kind === "tx" ? 64 : 40} hex characters`);
    return `${BASE}/${kind}/${lower}`;
  }
  if (kind === "block") {
    if (typeof value === "number" && !Number.isInteger(value)) {
      throw new RangeError("block must be a whole number");
    }
    if (typeof value !== "number" && typeof value !== "bigint") {
      throw new RangeError("block must be a whole number or bigint");
    }
    const n = BigInt(value);
    if (n < 0n) throw new RangeError("block cannot be negative");
    return `${BASE}/block/${n.toString()}`;
  }
  throw new TypeError(`kind must be "tx", "address" or "block", got ${JSON.stringify(kind)}`);
}
