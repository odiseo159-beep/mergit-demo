import { parseEth } from './parse-eth.js';
export function parseFundCommand(text) {
  if (typeof text !== 'string') throw new TypeError("text must be a string");
  const regex = /^\s*put\s+([0-9.]+)\s+eth\s+on\s+(?:https?:\/\/)?(?:www\.)?github\.com\/([^/]+)\/([^/]+)\/issues\/(\d+)(?:\/.*|#.*|\?.*)?\s*$/i;
  const match = text.match(regex);
  if (!match) throw new RangeError("does not match the pattern");
  const wei = parseEth(match[1]);
  if (wei === 0n) throw new RangeError("amount cannot be 0");
  return { wei, owner: match[2], repo: match[3], issue: parseInt(match[4], 10), url: `https://github.com/${match[2]}/${match[3]}/issues/${match[4]}` };
}
