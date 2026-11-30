// parseIssueUrl: extracts owner, repository, and issue number from an issue link.

const ISSUE_URL_REGEX = /^(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)\/issues\/(\d+)(?:\/)?(?:\?[^\s#]*)?(?:#[^\s]*)?$/;

/**
 * Parses a GitHub issue URL into owner, repo and issue number.
 * @param {unknown} url - The URL to parse
 * @returns {{ owner: string, repo: string, number: number } | null}
 */
export function parseIssueUrl(url) {
  if (typeof url !== "string") {
    return null;
  }

  const match = url.trim().match(ISSUE_URL_REGEX);
  if (!match) {
    return null;
  }

  const num = Number(match[3]);
  if (!Number.isInteger(num) || num <= 0) {
    return null;
  }

  return {
    owner: match[1],
    repo: match[2],
    number: num,
  };
}
