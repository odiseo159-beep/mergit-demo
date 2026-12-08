export function deadlineFrom(days, nowSeconds) {
  if (!Number.isInteger(days) || days < 1 || days > 365) {
    throw new RangeError("days must be an integer from 1 to 365");
  }

  if (!Number.isInteger(nowSeconds) || nowSeconds < 0) {
    throw new RangeError("nowSeconds must be a non-negative integer");
  }

  return BigInt(nowSeconds) + BigInt(days) * 86400n;
}
