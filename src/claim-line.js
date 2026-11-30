// parseClaim: reads Closes #N and Bounty: #N from a pull request description.

/**
 * Parses closes issues and bounty number from a PR body.
 * @param {string} body - PR description
 * @returns {{ closes: number[], bounty: number | null }}
 */
export function parseClaim(body) {
  if (typeof body !== "string") {
    throw new TypeError("parseClaim: body must be a string");
  }

  // Filter out lines inside fenced code blocks (``` ... ```)
  const lines = body.split(/\r?\n/);
  const activeLines = [];
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (!inCodeBlock) {
      activeLines.push(line);
    }
  }

  const text = activeLines.join("\n");

  // Extract closes issues (Closes, Fixes, Resolves) in order without duplicates
  const closes = [];
  const seen = new Set();
  const closesRegex = /\b(?:closes|fixes|resolves)\s*:?\s*#(\d+)\b/gi;
  let match;

  while ((match = closesRegex.exec(text)) !== null) {
    const num = Number(match[1]);
    if (!seen.has(num)) {
      seen.add(num);
      closes.push(num);
    }
  }

  // Extract first Bounty: #N line
  let bounty = null;
  for (const line of activeLines) {
    const m = line.match(/\bbounty:\s*#(\d+)\b/i);
    if (m) {
      bounty = Number(m[1]);
      break;
    }
  }

  return { closes, bounty };
}
