// Builds the "Fund this issue" link of the Mergit site.

import { parseEth } from "./parse-eth.js";

const ISSUE_URL_PATTERN = /^https:\/\/github\.com\/([A-Za-z0-9._-]+)\/([A-Za-z0-9._-]+)\/issues\/(\d+)$/;

/**
 * Builds the "Fund this issue" link of the Mergit site.
 * @param {string} issueUrl full GitHub issue URL
 * @param {string} amount decimal ETH amount string
 */
export function fundLink(issueUrl, amount) {
  if (typeof issueUrl !== "string") throw new TypeError("issueUrl must be a string");
  if (typeof amount !== "string") throw new TypeError("amount must be a string");

  const match = ISSUE_URL_PATTERN.exec(issueUrl);
  if (!match) {
    throw new RangeError("issueUrl must be a https://github.com/<owner>/<repo>/issues/<number> URL");
  }
  const [, owner, repo, issueText] = match;
  if (owner === "." || owner === ".." || repo === "." || repo === "..") {
    throw new RangeError("issueUrl must be a https://github.com/<owner>/<repo>/issues/<number> URL");
  }

  const issue = Number(issueText);
  if (!Number.isSafeInteger(issue) || issue < 1 || issueText.startsWith("0")) {
    throw new RangeError("issue number must be a positive whole number");
  }

  parseEth(amount);

  return `https://www.mergit.xyz/post?uri=${encodeURIComponent(issueUrl)}&amount=${encodeURIComponent(amount)}`;
}