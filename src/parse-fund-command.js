// Parses a fund command into a wei amount and a normalized GitHub issue target.

import { parseEth } from "./parse-eth.js";

const COMMAND_PATTERN = /^put\s+(\S+)\s+eth\s+on\s+(\S+)$/i;
const ISSUE_PATH_PATTERN = /^\/([A-Za-z0-9._-]+)\/([A-Za-z0-9._-]+)\/issues\/([^/]+)\/?$/;
const POSITIVE_INTEGER_PATTERN = /^[1-9]\d*$/;

/**
 * Validates and normalizes a GitHub issue URL.
 * @param {string} rawLink raw URL token from the fund command
 * @returns {{ owner: string, repo: string, issue: number, url: string }}
 */
function parseIssueUrl(rawLink) {
  const [authorityAndPath] = rawLink.split(/[?#]/, 1);
  if (
    authorityAndPath.startsWith("/") ||
    authorityAndPath.includes("\\") ||
    authorityAndPath.includes("@") ||
    /(?:^|\/)\.\.?(?:\/|$)/.test(authorityAndPath)
  ) {
    throw new RangeError("invalid GitHub issue URL");
  }

  let candidate;
  if (authorityAndPath.includes("://")) {
    if (!/^https?:\/\/[^/]/i.test(rawLink)) {
      throw new RangeError("URL scheme must be http or https");
    }
    candidate = rawLink;
  } else {
    candidate = `https://${rawLink}`;
  }

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new RangeError("invalid GitHub issue URL");
  }

  if (parsed.port !== "") {
    throw new RangeError("URL port is not allowed");
  }

  if (parsed.hostname !== "github.com" && parsed.hostname !== "www.github.com") {
    throw new RangeError("link host must be github.com");
  }

  const pathMatch = ISSUE_PATH_PATTERN.exec(parsed.pathname);
  if (!pathMatch) {
    throw new RangeError("link must point to a GitHub issue");
  }

  const [, owner, repo, issueStr] = pathMatch;
  if (!POSITIVE_INTEGER_PATTERN.test(issueStr)) {
    throw new RangeError("issue number must be a positive integer");
  }

  const issue = Number(issueStr);
  if (!Number.isSafeInteger(issue)) {
    throw new RangeError("issue number exceeds safe integer range");
  }

  return {
    owner,
    repo,
    issue,
    url: `https://github.com/${owner}/${repo}/issues/${issue}`,
  };
}

/**
 * Parses a fund command such as
 * "put 0.0005 ETH on https://github.com/owner/repo/issues/12".
 * @param {string} text raw fund command text
 * @returns {{ wei: bigint, owner: string, repo: string, issue: number, url: string }}
 */
export function parseFundCommand(text) {
  if (typeof text !== "string") {
    throw new TypeError("text must be a string");
  }

  const match = COMMAND_PATTERN.exec(text.trim());
  if (!match) {
    throw new RangeError('text must match "put <amount> ETH on <issue-url>"');
  }

  const [, amountStr, rawLink] = match;
  const wei = parseEth(amountStr);
  if (wei === 0n) {
    throw new RangeError("amount cannot be zero");
  }

  const target = parseIssueUrl(rawLink);
  return { wei, ...target };
}
