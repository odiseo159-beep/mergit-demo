export function shortAddress(address) {
  if (typeof address !== 'string' || !/^0x[0-9a-fA-F]{40}$/.test(address)) {
    throw new TypeError('Invalid EVM address');
  }
  return `${address.slice(0, 6)}\u2026${address.slice(-4)}`;
}
