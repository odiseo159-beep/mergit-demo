export function parseClaim(body) {
  if (typeof body !== "string") {
    throw new TypeError("body must be a string");
  }

  const closes = [];
  let bounty = null;
  let inCodeBlock = false;

  const lines = body.split('\n');
  const closeRegex = /(?:closes|fixes|resolves):?\s+#(\d+)/gi;
  const bountyRegex = /bounty:\s*#(\d+)/i;

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    let match;
    closeRegex.lastIndex = 0;
    while ((match = closeRegex.exec(line)) !== null) {
      const num = parseInt(match[1], 10);
      if (!closes.includes(num)) {
        closes.push(num);
      }
    }

    if (bounty === null) {
      const bMatch = line.match(bountyRegex);
      if (bMatch) {
        bounty = parseInt(bMatch[1], 10);
      }
    }
  }

  return { closes, bounty };
}
