// Parses an assistant fund command sentence into transaction details.
import { parseEth } from "./parse-eth.js";

/**
 * Turns a funding sentence into { wei, owner, repo, issue, url }.
 * e.g. "put 0.0005 ETH on https://github.com/owner/repo/issues/12"
 * @param {string} text
 */
export function parseFundCommand(text) {
  if (typeof text !== "string") {
    throw new TypeError("text must be a string");
  }

  const match = /^\s*put\s+(\S+)\s+eth\s+on\s+(\S+)\s*$/i.exec(text);
  if (!match) {
    throw new RangeError("text does not match required command pattern");
  }

  const wei = parseEth(match[1]);
  if (wei === 0n) {
    throw new RangeError("amount cannot be 0");
  }

  const rawLink = match[2];
  let urlObj;
  try {
    const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(rawLink);
    urlObj = new URL(hasScheme ? rawLink : `https://${rawLink}`);
  } catch {
    throw new RangeError("invalid issue link");
  }

  if (urlObj.protocol !== "http:" && urlObj.protocol !== "https:") {
    throw new RangeError("protocol must be http or https");
  }

  const host = urlObj.hostname.toLowerCase();
  if (host !== "github.com" && host !== "www.github.com") {
    throw new RangeError("host must be github.com");
  }

  const parts = urlObj.pathname.split("/").filter(Boolean);
  if (parts.length !== 4) {
    throw new RangeError("invalid GitHub issue link path");
  }

  const [owner, repo, type, issueStr] = parts;
  if (type !== "issues") {
    throw new RangeError("link must be a GitHub issue, not a pull request or other resource");
  }

  if (!/^\d+$/.test(issueStr)) {
    throw new RangeError("issue number must be digits");
  }

  const issue = parseInt(issueStr, 10);
  if (issue <= 0) {
    throw new RangeError("issue number must be greater than 0");
  }

  return {
    wei,
    owner,
    repo,
    issue,
    url: `https://github.com/${owner}/${repo}/issues/${issue}`,
  };
}
