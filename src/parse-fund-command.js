// Parses a funder's "put <amount> ETH on <issue link>" sentence for the Mergit agent.

import { parseEth } from "./parse-eth.js";

const COMMAND_PATTERN = /^put\s+(\S+)\s+eth\s+on\s+(\S+)$/i;
const LINK_HOST_PATTERN = /^(?:https?:\/\/)?(?:www\.)?github\.com(?::(?:80|443))?(\/.*)$/i;
const ISSUE_PATH_PATTERN = /^\/([A-Za-z0-9._-]+)\/([A-Za-z0-9._-]+)\/issues\/(\d+)\/?$/;

/**
 * Turns a fund command such as
 * "put 0.0005 ETH on https://github.com/owner/repo/issues/12" into the
 * wei amount and the GitHub issue the transaction needs.
 * @param {string} text the fund command sentence
 */
export function parseFundCommand(text) {
  if (typeof text !== "string") throw new TypeError("text must be a string");

  const match = COMMAND_PATTERN.exec(text.trim());
  if (!match) {
    throw new RangeError('text must look like "put <amount> ETH on <issue link>"');
  }
  const [, amountText, rawLink] = match;

  const wei = parseEth(amountText);
  if (wei === 0n) throw new RangeError("amount cannot be zero");

  const [link] = rawLink.split(/[?#]/, 1);
  const hostMatch = LINK_HOST_PATTERN.exec(link);
  if (!hostMatch) throw new RangeError("link must be a GitHub issue link");
  const linkMatch = ISSUE_PATH_PATTERN.exec(hostMatch[1]);
  if (!linkMatch) throw new RangeError("link must be a GitHub issue link");
  const [, owner, repo, issueText] = linkMatch;
  if (owner === "." || owner === ".." || repo === "." || repo === "..") {
    throw new RangeError("link must be a GitHub issue link");
  }

  const issue = Number(issueText);
  if (!Number.isSafeInteger(issue) || issue < 1) {
    throw new RangeError("issue number must be a positive whole number");
  }

  return {
    wei,
    owner,
    repo,
    issue,
    url: `https://github.com/${owner}/${repo}/issues/${issue}`,
  };
}
