export function parseClaim(body) {
  if (typeof body !== "string") throw new TypeError("body must be a string");
  // Remove fenced code blocks (``` ... ```) so claims inside them are ignored.
  const cleaned = body.replace(/```[\s\S]*?```/g, "");

  // Find issue numbers after Closes / Fixes / Resolves (case‑insensitive),
  // preserving order of first appearance and removing duplicates.
  const closesSet = new Set();
  const closes = [];
  const closesRegex = /(Closes|Fixes|Resolves)\s*#(\d+)/gi;
  let m;
  while ((m = closesRegex.exec(cleaned)) !== null) {
    const num = Number(m[2]);
    if (!closesSet.has(num)) {
      closesSet.add(num);
      closes.push(num);
    }
  }

  // Find the first Bounty line anywhere in the text.
  const bountyMatch = /Bounty:\s*#(\d+)/i.exec(cleaned);
  const bounty = bountyMatch ? Number(bountyMatch[1]) : null;

  return { closes, bounty };
}