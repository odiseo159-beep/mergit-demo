const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export function formatDeadline(seconds) {
  if (typeof seconds !== "number" && typeof seconds !== "bigint") throw new TypeError("seconds must be a number or bigint");
  const num = typeof seconds === "bigint" ? Number(seconds) : seconds;
  if (!Number.isFinite(num) || num < 0 || !Number.isSafeInteger(num)) throw new RangeError("seconds must be a non-negative safe integer");
  const d = new Date(num * 1000);
  if (Number.isNaN(d.getTime())) throw new RangeError("seconds out of Date range");
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}, ${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")} UTC`;
}
