import { parseEth } from "./parse-eth.js";

/**
 * Reads a funding command sentence and extracts the amount in wei and issue details.
 * Example: "put 0.0005 ETH on https://github.com/owner/repo/issues/12"
 *
 * @param {string} text
 * @returns {{ wei: bigint, owner: string, repo: string, issue: number, url: string }}
 */
export function parseFundCommand(text) {
  if (typeof text !== "string") {
    throw new TypeError("text must be a string");
  }

  const trimmed = text.trim();
  const match = /^put\s+(\S+)\s+eth\s+on\s+(\S+)$/i.exec(trimmed);
  if (!match) {
    throw new RangeError("sentence does not match pattern");
  }

  const [, amountStr, rawUrl] = match;

  const wei = parseEth(amountStr);
  if (wei === 0n) {
    throw new RangeError("amount cannot be 0");
  }

  const urlMatch = /^(?:https?:\/\/)?(?:www\.)?github\.com\/([^/]+)\/([^/]+)\/issues\/(\d+)(?:[/?#].*)?$/i.exec(rawUrl);
  if (!urlMatch) {
    throw new RangeError("invalid GitHub issue link");
  }

  const [, owner, repo, issueStr] = urlMatch;
  const issue = parseInt(issueStr, 10);
  const url = `https://github.com/${owner}/${repo}/issues/${issue}`;

  return {
    wei,
    owner,
    repo,
    issue,
    url,
  };
}
