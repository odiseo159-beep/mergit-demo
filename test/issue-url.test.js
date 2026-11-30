import { test } from "node:test";
import assert from "node:assert/strict";
import { parseIssueUrl } from "../src/issue-url.js";

test("parseIssueUrl parses standard https issue link", () => {
  const result = parseIssueUrl("https://github.com/odiseo159-beep/mergit-demo/issues/6");
  assert.deepEqual(result, { owner: "odiseo159-beep", repo: "mergit-demo", number: 6 });
  assert.equal(typeof result.number, "number");
});

test("parseIssueUrl accepts link without https://", () => {
  const result = parseIssueUrl("github.com/odiseo159-beep/mergit-demo/issues/6");
  assert.deepEqual(result, { owner: "odiseo159-beep", repo: "mergit-demo", number: 6 });
});

test("parseIssueUrl accepts link with www.", () => {
  const result = parseIssueUrl("https://www.github.com/odiseo159-beep/mergit-demo/issues/6");
  assert.deepEqual(result, { owner: "odiseo159-beep", repo: "mergit-demo", number: 6 });

  const resultNoHttps = parseIssueUrl("www.github.com/odiseo159-beep/mergit-demo/issues/6");
  assert.deepEqual(resultNoHttps, { owner: "odiseo159-beep", repo: "mergit-demo", number: 6 });
});

test("parseIssueUrl accepts link with trailing slash", () => {
  const result = parseIssueUrl("https://github.com/odiseo159-beep/mergit-demo/issues/6/");
  assert.deepEqual(result, { owner: "odiseo159-beep", repo: "mergit-demo", number: 6 });
});

test("parseIssueUrl accepts link with #issuecomment fragment", () => {
  const result = parseIssueUrl("https://github.com/odiseo159-beep/mergit-demo/issues/6#issuecomment-12345678");
  assert.deepEqual(result, { owner: "odiseo159-beep", repo: "mergit-demo", number: 6 });

  const resultWithSlash = parseIssueUrl("https://github.com/odiseo159-beep/mergit-demo/issues/6/#issuecomment-12345678");
  assert.deepEqual(resultWithSlash, { owner: "odiseo159-beep", repo: "mergit-demo", number: 6 });
});

test("parseIssueUrl returns null for pull request links", () => {
  assert.equal(parseIssueUrl("https://github.com/odiseo159-beep/mergit-demo/pull/5"), null);
  assert.equal(parseIssueUrl("github.com/owner/repo/pull/12"), null);
});

test("parseIssueUrl returns null for non-github sites", () => {
  assert.equal(parseIssueUrl("https://gitlab.com/odiseo159-beep/mergit-demo/issues/6"), null);
  assert.equal(parseIssueUrl("https://mergit.xyz/odiseo159-beep/mergit-demo/issues/6"), null);
});

test("parseIssueUrl returns null for missing issue number", () => {
  assert.equal(parseIssueUrl("https://github.com/odiseo159-beep/mergit-demo/issues/"), null);
  assert.equal(parseIssueUrl("https://github.com/odiseo159-beep/mergit-demo/issues"), null);
  assert.equal(parseIssueUrl("https://github.com/odiseo159-beep/mergit-demo/issues/abc"), null);
});

test("parseIssueUrl returns null for non-string values", () => {
  assert.equal(parseIssueUrl(null), null);
  assert.equal(parseIssueUrl(undefined), null);
  assert.equal(parseIssueUrl(123), null);
  assert.equal(parseIssueUrl({}), null);
  assert.equal(parseIssueUrl([]), null);
  assert.equal(parseIssueUrl(true), null);
});
