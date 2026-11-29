import { test } from "node:test";
import assert from "node:assert/strict";
import { parseFundCommand } from "../src/parse-fund-command.js";

test("parses standard funding command with full url", () => {
  const result = parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/issues/12");
  assert.deepEqual(result, {
    wei: 500000000000000n,
    owner: "owner",
    repo: "repo",
    issue: 12,
    url: "https://github.com/owner/repo/issues/12",
  });
});

test("parses whole eth amount", () => {
  const result = parseFundCommand("put 1 ETH on https://github.com/foo/bar/issues/42");
  assert.equal(result.wei, 10n ** 18n);
  assert.equal(result.owner, "foo");
  assert.equal(result.repo, "bar");
  assert.equal(result.issue, 42);
  assert.equal(result.url, "https://github.com/foo/bar/issues/42");
});

test("is case-insensitive for put, eth and on", () => {
  const result = parseFundCommand("PUT 0.05 eth On https://github.com/owner/repo/issues/99");
  assert.equal(result.wei, 50000000000000000n);
  assert.equal(result.issue, 99);
});

test("handles extra spaces around and between words", () => {
  const result = parseFundCommand("   put   0.001   ETH    on    https://github.com/owner/repo/issues/7   ");
  assert.equal(result.wei, 1000000000000000n);
  assert.equal(result.issue, 7);
});

test("cleans links without https:// or www.", () => {
  const r1 = parseFundCommand("put 0.0005 ETH on github.com/owner/repo/issues/12");
  assert.equal(r1.url, "https://github.com/owner/repo/issues/12");

  const r2 = parseFundCommand("put 0.0005 ETH on www.github.com/owner/repo/issues/12");
  assert.equal(r2.url, "https://github.com/owner/repo/issues/12");
});

test("cleans links with trailing slashes, queries, and fragments", () => {
  const r1 = parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/issues/12/");
  assert.equal(r1.url, "https://github.com/owner/repo/issues/12");

  const r2 = parseFundCommand("put 0.0005 ETH on github.com/owner/repo/issues/12?foo=bar#comment-123");
  assert.equal(r2.url, "https://github.com/owner/repo/issues/12");

  const r3 = parseFundCommand("put 0.0005 ETH on www.github.com/owner/repo/issues/12/?query=1#frag");
  assert.equal(r3.url, "https://github.com/owner/repo/issues/12");
});

test("rejects amount of 0", () => {
  assert.throws(() => parseFundCommand("put 0 ETH on https://github.com/owner/repo/issues/12"), RangeError);
  assert.throws(() => parseFundCommand("put 0.0 ETH on https://github.com/owner/repo/issues/12"), RangeError);
});

test("rejects negative amount", () => {
  assert.throws(() => parseFundCommand("put -1 ETH on https://github.com/owner/repo/issues/12"), RangeError);
});

test("rejects invalid amounts", () => {
  assert.throws(() => parseFundCommand("put abc ETH on https://github.com/owner/repo/issues/12"), RangeError);
});

test("rejects pull request links", () => {
  assert.throws(() => parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/pull/12"), RangeError);
  assert.throws(() => parseFundCommand("put 0.0005 ETH on github.com/owner/repo/pull/12"), RangeError);
});

test("rejects links from another host", () => {
  assert.throws(() => parseFundCommand("put 0.0005 ETH on https://gitlab.com/owner/repo/issues/12"), RangeError);
  assert.throws(() => parseFundCommand("put 0.0005 ETH on bitbucket.org/owner/repo/issues/12"), RangeError);
});

test("rejects links without an issue number", () => {
  assert.throws(() => parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/issues"), RangeError);
  assert.throws(() => parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/issues/"), RangeError);
  assert.throws(() => parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/issues/abc"), RangeError);
});

test("rejects sentences that do not match the pattern", () => {
  const bad = [
    "send 0.0005 ETH to https://github.com/owner/repo/issues/12",
    "put 0.0005 ETH",
    "put 0.0005 ETH on",
    "put 0.0005 BTC on https://github.com/owner/repo/issues/12",
    "put 0.0005 ETH on https://github.com/owner/repo/issues/12 extra words",
    "",
    "hello world",
  ];
  for (const b of bad) {
    assert.throws(() => parseFundCommand(b), RangeError);
  }
});

test("rejects non-string inputs", () => {
  for (const bad of [null, undefined, 123, 123n, {}, [], true]) {
    assert.throws(() => parseFundCommand(bad), TypeError);
  }
});
