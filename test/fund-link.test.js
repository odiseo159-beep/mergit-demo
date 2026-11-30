import { test } from "node:test";
import assert from "node:assert/strict";
import { fundLink } from "../src/fund-link.js";

test("builds fund link for valid issueUrl and amount", () => {
  const result = fundLink("https://github.com/odiseo159-beep/mergit-demo/issues/6", "0.0005");
  assert.equal(
    result,
    "https://www.mergit.xyz/post?uri=https%3A%2F%2Fgithub.com%2Fodiseo159-beep%2Fmergit-demo%2Fissues%2F6&amount=0.0005",
  );
});

test("encodes URL with encodeURIComponent", () => {
  const url = "https://github.com/owner/repo/issues/123";
  const amount = "1.5";
  const expectedUri = encodeURIComponent(url);
  const expectedAmount = encodeURIComponent(amount);
  assert.equal(fundLink(url, amount), `https://www.mergit.xyz/post?uri=${expectedUri}&amount=${expectedAmount}`);
});

test("throws RangeError when issueUrl is invalid", () => {
  const badUrls = [
    "http://github.com/owner/repo/issues/6",
    "https://www.github.com/owner/repo/issues/6",
    "https://github.com/owner/repo/issues",
    "https://github.com/owner/repo/issues/0",
    "https://github.com/owner/repo/issues/-1",
    "https://github.com/owner/repo/issues/1.5",
    "https://github.com/owner/repo/pull/6",
    "https://gitlab.com/owner/repo/issues/6",
    "https://github.com/owner/repo/issues/6/",
    "https://github.com/owner/repo/issues/6?foo=bar",
    "https://github.com/owner/repo/issues/6#hash",
  ];

  for (const url of badUrls) {
    assert.throws(() => fundLink(url, "0.0005"), RangeError);
  }
});

test("throws RangeError when amount is not a plain decimal string", () => {
  const badAmounts = [
    "-1",
    "-0.5",
    "1e-3",
    "1E3",
    "abc",
    ".5",
    "1.",
    "+1",
    "0x10",
    "1.2.3",
    "1.0000000000000000001",
    "",
    "   ",
    "0.0005 ETH",
  ];

  for (const amount of badAmounts) {
    assert.throws(
      () => fundLink("https://github.com/owner/repo/issues/6", amount),
      RangeError,
    );
  }
});

test("throws TypeError when arguments are not strings", () => {
  assert.throws(() => fundLink(123, "0.0005"), TypeError);
  assert.throws(() => fundLink("https://github.com/owner/repo/issues/6", 0.0005), TypeError);
});