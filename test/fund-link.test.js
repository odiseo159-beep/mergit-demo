import { test } from "node:test";
import assert from "node:assert/strict";
import { fundLink } from "../src/fund-link.js";

test("fundLink builds correct URL with encoded issue link and amount", () => {
  const result = fundLink("https://github.com/odiseo159-beep/mergit-demo/issues/6", "0.0005");
  const expected = "https://www.mergit.xyz/post?uri=https%3A%2F%2Fgithub.com%2Fodiseo159-beep%2Fmergit-demo%2Fissues%2F6&amount=0.0005";
  assert.equal(result, expected);
});

test("fundLink works with whole number amount string", () => {
  const result = fundLink("https://github.com/odiseo159-beep/mergit-demo/issues/12", "1");
  const expected = "https://www.mergit.xyz/post?uri=https%3A%2F%2Fgithub.com%2Fodiseo159-beep%2Fmergit-demo%2Fissues%2F12&amount=1";
  assert.equal(result, expected);
});

test("fundLink throws RangeError for invalid issueUrl", () => {
  assert.throws(() => fundLink("http://github.com/owner/repo/issues/1", "0.0005"), RangeError);
  assert.throws(() => fundLink("github.com/owner/repo/issues/1", "0.0005"), RangeError);
  assert.throws(() => fundLink("https://github.com/owner/repo/pull/1", "0.0005"), RangeError);
  assert.throws(() => fundLink("https://gitlab.com/owner/repo/issues/1", "0.0005"), RangeError);
  assert.throws(() => fundLink("https://github.com/owner/repo/issues/", "0.0005"), RangeError);
  assert.throws(() => fundLink(null, "0.0005"), RangeError);
  assert.throws(() => fundLink(undefined, "0.0005"), RangeError);
  assert.throws(() => fundLink(123, "0.0005"), RangeError);
});

test("fundLink throws RangeError for invalid amount", () => {
  assert.throws(() => fundLink("https://github.com/owner/repo/issues/1", "-0.0005"), RangeError);
  assert.throws(() => fundLink("https://github.com/owner/repo/issues/1", "abc"), RangeError);
  assert.throws(() => fundLink("https://github.com/owner/repo/issues/1", "1e-4"), RangeError);
  assert.throws(() => fundLink("https://github.com/owner/repo/issues/1", 0.0005), RangeError);
  assert.throws(() => fundLink("https://github.com/owner/repo/issues/1", null), RangeError);
  assert.throws(() => fundLink("https://github.com/owner/repo/issues/1", ""), RangeError);
});
