import { test } from "node:test";
import assert from "node:assert/strict";
import { parseFundCommand } from "../src/parse-fund-command.js";

test("parses standard command sentence", () => {
  const result = parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/issues/12");
  assert.deepEqual(result, {
    wei: 500000000000000n,
    owner: "owner",
    repo: "repo",
    issue: 12,
    url: "https://github.com/owner/repo/issues/12",
  });
});

test("is case-insensitive for put, ETH and on", () => {
  const r1 = parseFundCommand("PUT 1 eth ON https://github.com/alice/project/issues/42");
  assert.equal(r1.wei, 1000000000000000000n);
  assert.equal(r1.owner, "alice");
  assert.equal(r1.repo, "project");
  assert.equal(r1.issue, 42);

  const r2 = parseFundCommand("pUt 0.5 Eth oN https://github.com/bob/repo/issues/1");
  assert.equal(r2.wei, 500000000000000000n);
});

test("accepts extra spaces between words and around sentence", () => {
  const result = parseFundCommand("   put   0.0005   ETH   on   https://github.com/owner/repo/issues/12   ");
  assert.deepEqual(result, {
    wei: 500000000000000n,
    owner: "owner",
    repo: "repo",
    issue: 12,
    url: "https://github.com/owner/repo/issues/12",
  });
});

test("cleans links without https, with www, trailing slash, queries, or fragments", () => {
  const variants = [
    "github.com/owner/repo/issues/12",
    "www.github.com/owner/repo/issues/12",
    "http://github.com/owner/repo/issues/12/",
    "https://www.github.com/owner/repo/issues/12?tab=bounties",
    "https://github.com/owner/repo/issues/12#issuecomment-12345",
    "github.com/owner/repo/issues/12/?foo=bar#section",
  ];

  for (const v of variants) {
    const res = parseFundCommand(`put 0.001 ETH on ${v}`);
    assert.equal(res.url, "https://github.com/owner/repo/issues/12");
    assert.equal(res.owner, "owner");
    assert.equal(res.repo, "repo");
    assert.equal(res.issue, 12);
  }
});

test("throws RangeError if amount is 0", () => {
  assert.throws(() => parseFundCommand("put 0 ETH on https://github.com/owner/repo/issues/12"), RangeError);
  assert.throws(() => parseFundCommand("put 0.0 ETH on https://github.com/owner/repo/issues/12"), RangeError);
});

test("throws RangeError for invalid GitHub issue links", () => {
  // pull request instead of issue
  assert.throws(() => parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/pull/12"), RangeError);
  // other host
  assert.throws(() => parseFundCommand("put 0.0005 ETH on https://gitlab.com/owner/repo/issues/12"), RangeError);
  // no issue number
  assert.throws(() => parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/issues"), RangeError);
  assert.throws(() => parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/issues/"), RangeError);
});

test("throws RangeError for sentence not matching pattern", () => {
  assert.throws(() => parseFundCommand("fund 0.0005 ETH on https://github.com/owner/repo/issues/12"), RangeError);
  assert.throws(() => parseFundCommand("put 0.0005 BTC on https://github.com/owner/repo/issues/12"), RangeError);
  assert.throws(() => parseFundCommand("put 0.0005 ETH to https://github.com/owner/repo/issues/12"), RangeError);
  assert.throws(() => parseFundCommand("random sentence"), RangeError);
});

test("throws TypeError for non-string input", () => {
  for (const bad of [null, undefined, 123, {}, [], true]) {
    assert.throws(() => parseFundCommand(bad), TypeError);
  }
});
