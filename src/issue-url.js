export function parseIssueUrl(url) {
  if (typeof url !== 'string') return null;
  const regex = /^(?:https?:\/\/)?(?:www\.)?github\.com\/([^/]+)\/([^/]+)\/issues\/(\d+)(?:\/.*|#.*)?$/i;
  const match = url.match(regex);
  if (!match) return null;
  return { owner: match[1], repo: match[2], number: parseInt(match[3], 10) };
}
