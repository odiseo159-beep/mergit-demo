export function explorerUrl(kind, value) {
  const base = "https://sepolia-explorer.giwa.io";
  if (kind === "tx") {
    if (typeof value !== "string" || !/^0x[0-9a-fA-F]{64}$/.test(value)) {
      throw new RangeError("invalid tx hash");
    }
    return `${base}/tx/${value.toLowerCase()}`;
  }
  if (kind === "address") {
    if (typeof value !== "string" || !/^0x[0-9a-fA-F]{40}$/.test(value)) {
      throw new RangeError("invalid address");
    }
    return `${base}/address/${value.toLowerCase()}`;
  }
  if (kind === "block") {
    if (typeof value !== "number" && typeof value !== "bigint") {
      throw new RangeError("invalid block");
    }
    const n = Number(value);
    if (!Number.isInteger(n) || n < 0) {
      throw new RangeError("invalid block");
    }
    return `${base}/block/${n}`;
  }
  throw new TypeError("unknown kind");
}
