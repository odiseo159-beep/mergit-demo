// Reads the one sentence a funder types ("put 0.0005 ETH on <issue link>")
// into the pieces a funding transaction needs.

import { parseEth } from "./parse-eth.js";

// "put <amount> ETH on <link>", with put/ETH/on case-insensitive and any run
// of spaces between the words (the sentence itself is trimmed first).
const COMMAND = /^put\s+(\S+)\s+eth\s+on\s+(\S+)$/i;

// A GitHub issue link, with or without https:// and www., and with an optional
// trailing slash, ?query or #fragment that are not part of the clean form.
const ISSUE_LINK =
  /^(?:https?:\/\/)?(?:www\.)?github\.com\/([^/\s]+)\/([^/\s]+)\/issues\/(\d+)\/?(?:[?#].*)?$/i;

/**
 * Parses a funding command into its amount and target issue.
 * @param {string} text e.g. "put 0.0005 ETH on https://github.com/owner/repo/issues/12"
 * @returns {{ wei: bigint, owner: string, repo: string, issue: number, url: string }}
 */
export function parseFundCommand(text) {
  if (typeof text !== "string") throw new TypeError("text must be a string");

  const command = COMMAND.exec(text.trim());
  if (!command) throw new RangeError("text must read 'put <amount> ETH on <issue link>'");
  const [, amount, link] = command;

  const wei = parseEth(amount);
  if (wei === 0n) throw new RangeError("amount must be greater than zero");

  const issueLink = ISSUE_LINK.exec(link);
  if (!issueLink) throw new RangeError("link must be a GitHub issue URL");
  const [, owner, repo, number] = issueLink;
  const issue = Number(number);

  return {
    wei,
    owner,
    repo,
    issue,
    url: `https://github.com/${owner}/${repo}/issues/${issue}`,
  };
}
