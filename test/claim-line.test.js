import { test } from "node:test";
import assert from "node:assert/strict";
import { parseClaim } from "../src/claim-line.js";

test("empty string returns empty closes and null bounty", () => {
  const result = parseClaim("");
  assert.deepEqual(result, { closes: [], bounty: null });
});

test("parses Closes #N", () => {
  const result = parseClaim("Closes #1");
  assert.deepEqual(result, { closes: [1], bounty: null });
});

test("parses multiple keywords and removes duplicates", () => {
  const result = parseClaim("Closes #1 Fixes #2 Resolves #1");
  assert.deepEqual(result, { closes: [1, 2], bounty: null });
});

test("handles case insensitivity", () => {
  const result = parseClaim("cLoSeS #3 RESOLVES #4");
  assert.deepEqual(result, { closes: [3, 4], bounty: null });
});

test("ignores code block", () => {
  const result = parseClaim("```\nCloses #5\n```");
  assert.deepEqual(result, { closes: [], bounty: null });
});

test("parses bounty line", () => {
  const result = parseClaim("Bounty: #42");
  assert.deepEqual(result, { closes: [], bounty: 42 });
});

test("first bounty only", () => {
  const result = parseClaim("Bounty: #5\nBounty: #6");
  assert.deepEqual(result, { closes: [], bounty: 5 });
});

test("mixed claim and bounty", () => {
  const result = parseClaim("Closes #10 Bounty: #7");
  assert.deepEqual(result, { closes: [10], bounty: 7 });
});

test("duplicate issue numbers are removed", () => {
  const result = parseClaim("Closes #1 #1 #1");
  assert.deepEqual(result, { closes: [1], bounty: null });
});

test("description with no claim", () => {
  const result = parseClaim("Just some text without any claim");
  assert.deepEqual(result, { closes: [], bounty: null });
});