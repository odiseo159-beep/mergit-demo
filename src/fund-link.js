// fundLink: builds the "Fund this issue" link of the Mergit site.

const ISSUE_URL_REGEX = /^https:\/\/github\.com\/[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+\/issues\/\d+$/;
const DECIMAL_AMOUNT_REGEX = /^\d+(?:\.\d+)?$/;

/**
 * Builds the "Fund this issue" link of the Mergit site.
 * @param {string} issueUrl - Full GitHub issue URL
 * @param {string} amount - Plain decimal string (e.g. "0.0005")
 * @returns {string} Encoded URL
 */
export function fundLink(issueUrl, amount) {
  if (typeof issueUrl !== "string" || !ISSUE_URL_REGEX.test(issueUrl)) {
    throw new RangeError("fundLink: issueUrl must be a https://github.com/<owner>/<repo>/issues/<number> address");
  }

  if (typeof amount !== "string" || !DECIMAL_AMOUNT_REGEX.test(amount)) {
    throw new RangeError("fundLink: amount must be a plain decimal string");
  }

  return `https://www.mergit.xyz/post?uri=${encodeURIComponent(issueUrl)}&amount=${amount}`;
}
