import { test } from "node:test";
import assert from "node:assert/strict";
import { parseFundCommand } from "../src/parse-fund-command.js";

test("parses the sentence from the issue", () => {
  assert.deepEqual(
    parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/issues/12"),
    {
      wei: 500000000000000n,
      owner: "owner",
      repo: "repo",
      issue: 12,
      url: "https://github.com/owner/repo/issues/12",
    },
  );
});

test("takes the amount through parseEth", () => {
  assert.equal(
    parseFundCommand("put 1 ETH on github.com/owner/repo/issues/1").wei,
    10n ** 18n,
  );
  assert.equal(
    parseFundCommand("put 1.000000000000000001 ETH on github.com/owner/repo/issues/1").wei,
    1_000_000_000_000_000_001n,
  );
});

test("rejects an amount of zero", () => {
  assert.throws(() => parseFundCommand("put 0 ETH on github.com/owner/repo/issues/1"), RangeError);
  assert.throws(() => parseFundCommand("put 0.0 ETH on github.com/owner/repo/issues/1"), RangeError);
});

test("rejects an amount parseEth rejects", () => {
  assert.throws(() => parseFundCommand("put -1 ETH on github.com/owner/repo/issues/1"), RangeError);
  assert.throws(() => parseFundCommand("put abc ETH on github.com/owner/repo/issues/1"), RangeError);
});

test("put, ETH and on are case-insensitive", () => {
  assert.equal(
    parseFundCommand("PUT 0.0005 eth ON https://github.com/owner/repo/issues/12").issue,
    12,
  );
  assert.equal(
    parseFundCommand("Put 0.0005 Eth On https://github.com/owner/repo/issues/12").owner,
    "owner",
  );
});

test("extra spaces between the words and around the sentence are fine", () => {
  assert.equal(
    parseFundCommand("   put    0.0005    ETH    on    https://github.com/owner/repo/issues/12   ").issue,
    12,
  );
});

test("accepts a link without https:// or www.", () => {
  const clean = "https://github.com/owner/repo/issues/12";
  for (const link of [
    "https://github.com/owner/repo/issues/12",
    "http://github.com/owner/repo/issues/12",
    "https://www.github.com/owner/repo/issues/12",
    "www.github.com/owner/repo/issues/12",
    "github.com/owner/repo/issues/12",
  ]) {
    assert.equal(parseFundCommand(`put 0.0005 ETH on ${link}`).url, clean);
  }
});

test("cleans a trailing slash, query and fragment off the url", () => {
  const clean = "https://github.com/owner/repo/issues/12";
  for (const link of [
    "https://github.com/owner/repo/issues/12/",
    "https://github.com/owner/repo/issues/12?foo=bar",
    "https://github.com/owner/repo/issues/12#comment-1",
    "github.com/owner/repo/issues/12/?x=1#y",
  ]) {
    assert.equal(parseFundCommand(`put 0.0005 ETH on ${link}`).url, clean);
  }
});

test("keeps owner, repo and issue number from the link", () => {
  const got = parseFundCommand("put 0.0005 ETH on https://github.com/octocat/Hello-World/issues/347");
  assert.equal(got.owner, "octocat");
  assert.equal(got.repo, "Hello-World");
  assert.equal(got.issue, 347);
  assert.equal(got.url, "https://github.com/octocat/Hello-World/issues/347");
});

test("rejects anything that is not a GitHub issue link", () => {
  for (const link of [
    "https://github.com/owner/repo/pull/12",
    "https://github.com/owner/repo/issues/",
    "https://github.com/owner/repo/issues/abc",
    "https://gitlab.com/owner/repo/issues/12",
    "https://example.com/owner/repo/issues/12",
    "https://github.com/owner/repo",
  ]) {
    assert.throws(() => parseFundCommand(`put 0.0005 ETH on ${link}`), RangeError);
  }
});

test("rejects a sentence that does not match the pattern", () => {
  for (const bad of [
    "",
    "send 0.0005 ETH on github.com/owner/repo/issues/12",
    "put 0.0005 on github.com/owner/repo/issues/12",
    "put 0.0005 ETH github.com/owner/repo/issues/12",
    "put 0.0005 ETH on",
    "0.0005 ETH on github.com/owner/repo/issues/12",
  ]) {
    assert.throws(() => parseFundCommand(bad), RangeError);
  }
});

test("rejects anything that is not a string", () => {
  for (const bad of [1, 1n, null, undefined, {}, ["put"]]) {
    assert.throws(() => parseFundCommand(bad), TypeError);
  }
});
