import { test } from "node:test";
import assert from "node:assert/strict";
import { parseClaim } from "../src/claim-line.js";

test("parseClaim empty string returns empty closes and null bounty", () => {
  assert.deepEqual(parseClaim(""), { closes: [], bounty: null });
});

test("parseClaim parses several keywords (closes, fixes, resolves) and handles case", () => {
  const body = `
    closes #12
    Fixes #15
    RESOLVES #20
  `;
  const result = parseClaim(body);
  assert.deepEqual(result.closes, [12, 15, 20]);
  assert.equal(result.bounty, null);
});

test("parseClaim removes duplicate issue numbers in order of appearance", () => {
  const body = `
    Closes #12
    Fixes #15
    resolves #12
    closes #15
    fixes #30
  `;
  const result = parseClaim(body);
  assert.deepEqual(result.closes, [12, 15, 30]);
});

test("parseClaim parses first Bounty: #N line", () => {
  const body = `
    Closes #5
    Bounty: #42
    Bounty: #99
  `;
  const result = parseClaim(body);
  assert.deepEqual(result.closes, [5]);
  assert.equal(result.bounty, 42);
});

test("parseClaim ignores lines inside fenced code blocks", () => {
  const body = `
    Here is an example:
    \`\`\`markdown
    Closes #999
    Bounty: #888
    \`\`\`
    Real claim:
    Closes #10
    Bounty: #20
  `;
  const result = parseClaim(body);
  assert.deepEqual(result.closes, [10]);
  assert.equal(result.bounty, 20);
});

test("parseClaim returns empty and null for description with no claim", () => {
  const body = "This is a refactor without any issue link or bounty.";
  assert.deepEqual(parseClaim(body), { closes: [], bounty: null });
});

test("parseClaim throws TypeError for non-string input", () => {
  assert.throws(() => parseClaim(null), TypeError);
  assert.throws(() => parseClaim(undefined), TypeError);
  assert.throws(() => parseClaim(123), TypeError);
  assert.throws(() => parseClaim({}), TypeError);
  assert.throws(() => parseClaim([]), TypeError);
});
