const BASE = "https://sepolia-explorer.giwa.io";

export function explorerUrl(kind, value) {
  if (typeof value !== "string" || !value.trim()) {
    throw new TypeError("value must be a non-empty string");
  }
  const v = value.trim();
  if (kind === "tx") return `${BASE}/tx/${v}`;
  if (kind === "address") return `${BASE}/address/${v}`;
  if (kind === "block") return `${BASE}/block/${v}`;
  throw new RangeError(`unsupported kind: ${kind}`);
}
