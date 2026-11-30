export function isAddress(text) {
  if (typeof text !== 'string') return false;
  return /^0x[0-9a-fA-F]{40}$/.test(text);
}
