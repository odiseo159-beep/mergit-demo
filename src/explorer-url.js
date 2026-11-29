/**
 * Builds a GIWA Sepolia explorer URL for a transaction hash, address, or block number.
 *
 * @param {"tx"|"address"|"block"} kind - The type of entity to link to.
 * @param {string|number|bigint} value - The identifier:
 *   - For "tx": a hex string `0x` followed by 64 hex characters.
 *   - For "address": a hex string `0x` followed by 40 hex characters.
 *   - For "block": a non‑negative integer (Number or bigint).
 *
 * @returns {string} The full explorer URL.
 *
 * @throws {RangeError} If the value does not match the expected format or range.
 * @throws {TypeError} If `kind` is not one of the supported types.
 */
export function explorerUrl(kind, value) {
  const base = "https://sepolia-explorer.giwa.io";

  if (kind === "tx") {
    if (typeof value !== "string") throw new RangeError("tx hash must be a string");
    const lowered = value.toLowerCase();
    if (!/^0x[0-9a-f]{64}$/.test(lowered)) throw new RangeError("invalid tx hash");
    return `${base}/tx/${lowered}`;
  }

  if (kind === "address") {
    if (typeof value !== "string") throw new RangeError("address must be a string");
    const lowered = value.toLowerCase();
    if (!/^0x[0-9a-f]{40}$/.test(lowered)) throw new RangeError("invalid address");
    return `${base}/address/${lowered}`;
  }

  if (kind === "block") {
    if (typeof value !== "number" && typeof value !== "bigint")
      throw new RangeError("block must be a number or bigint");
    const num = typeof value === "bigint" ? value : BigInt(value);
    if (num < 0n) throw new RangeError("block number cannot be negative");
    if (typeof value === "number" && !Number.isInteger(value))
      throw new RangeError("block number must be an integer");
    return `${base}/block/${num.toString()}`;
  }

  throw new TypeError(`unknown kind "${kind}"`);
}