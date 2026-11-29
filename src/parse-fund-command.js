import { parseEth } from "./parse-eth.js";

/**
 * Parses a command that places an ETH bounty on a GitHub issue.
 * @param {string} text e.g. "put 0.0005 ETH on github.com/owner/repo/issues/12"
 */
export function parseFundCommand(text) {
  if (typeof text !== "string") throw new TypeError("text must be a string");

  const match = /^\s*put\s+(\S+)\s+ETH\s+on\s+(?:https:\/\/)?(?:www\.)?github\.com\/([^/\s]+)\/([^/\s]+)\/issues\/(\d+)\/?(?:[?#][^\s]*)?\s*$/i.exec(text);
  if (!match) throw new RangeError("text must be a GitHub issue funding command");

  const [, amount, owner, repo, issueText] = match;
  const wei = parseEth(amount);
  if (wei === 0n) throw new RangeError("amount must be greater than zero");

  const issue = Number(issueText);
  if (!Number.isSafeInteger(issue)) throw new RangeError("issue number is too large");

  return {
    wei,
    owner,
    repo,
    issue,
    url: `https://github.com/${owner}/${repo}/issues/${issue}`,
  };
}
