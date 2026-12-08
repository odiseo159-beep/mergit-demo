import { test } from "node:test";
import assert from "node:assert/strict";
import { parseFundCommand } from "../src/parse-fund-command.js";

const CANONICAL = {
  wei: 500_000_000_000_000n,
  owner: "owner",
  repo: "repo",
  issue: 12,
  url: "https://github.com/owner/repo/issues/12",
};

test("parses the example sentence from the issue", () => {
  const result = parseFundCommand(
    "put 0.0005 ETH on https://github.com/owner/repo/issues/12",
  );
  assert.deepEqual(result, CANONICAL);
  assert.equal(typeof result.wei, "bigint");
});

test("parses whole ETH and the smallest amount of 1 wei", () => {
  assert.equal(
    parseFundCommand("put 1 ETH on https://github.com/owner/repo/issues/1").wei,
    10n ** 18n,
  );
  assert.equal(
    parseFundCommand(
      "put 0.000000000000000001 ETH on https://github.com/owner/repo/issues/1",
    ).wei,
    1n,
  );
  assert.equal(
    parseFundCommand("put 1.5000 ETH on https://github.com/owner/repo/issues/1").wei,
    1_500_000_000_000_000_000n,
  );
});

test("rejects an amount of zero", () => {
  for (const zero of ["0", "0.0", "0.000000000000000000"]) {
    assert.throws(
      () => parseFundCommand(`put ${zero} ETH on https://github.com/owner/repo/issues/12`),
      RangeError,
    );
  }
});

test("rejects amounts parseEth rejects", () => {
  for (const bad of ["-1", "-0.5", "1e-3", "1E3", "abc", ".5", "1.", "+1", "0x10", "1.2.3", "1.0000000000000000001"]) {
    assert.throws(
      () => parseFundCommand(`put ${bad} ETH on https://github.com/owner/repo/issues/12`),
      RangeError,
    );
  }
});

test("accepts put, ETH and on in any case", () => {
  for (const sentence of [
    "PUT 0.0005 eth ON https://github.com/owner/repo/issues/12",
    "Put 0.0005 Eth oN https://github.com/owner/repo/issues/12",
  ]) {
    assert.deepEqual(parseFundCommand(sentence), CANONICAL);
  }
});

test("accepts extra spaces between the words and around the sentence", () => {
  for (const sentence of [
    "   put   0.0005    ETH   on   https://github.com/owner/repo/issues/12   ",
    "\tput\t0.0005\tETH\ton\thttps://github.com/owner/repo/issues/12\n",
  ]) {
    assert.deepEqual(parseFundCommand(sentence), CANONICAL);
  }
});

test("accepts links without https:// or www. and always returns the clean url", () => {
  for (const link of [
    "github.com/owner/repo/issues/12",
    "www.github.com/owner/repo/issues/12",
    "http://github.com/owner/repo/issues/12",
    "https://www.github.com/owner/repo/issues/12",
    "HTTPS://WWW.GitHub.COM/owner/repo/issues/12",
  ]) {
    assert.deepEqual(parseFundCommand(`put 0.0005 ETH on ${link}`), CANONICAL);
  }
});

test("accepts a trailing slash, a query or a fragment on the link", () => {
  for (const link of [
    "https://github.com/owner/repo/issues/12/",
    "https://github.com/owner/repo/issues/12?foo=bar&baz=1",
    "https://github.com/owner/repo/issues/12#issuecomment-123",
    "https://github.com/owner/repo/issues/12/?foo=bar#issuecomment-123",
    "github.com/owner/repo/issues/12?redirect=1",
  ]) {
    assert.deepEqual(parseFundCommand(`put 0.0005 ETH on ${link}`), CANONICAL);
  }
});

test("keeps the owner and repo spelling as written", () => {
  assert.deepEqual(
    parseFundCommand("put 1 ETH on https://github.com/Odiseo159-Beep/Mergit.Demo/issues/99"),
    {
      wei: 10n ** 18n,
      owner: "Odiseo159-Beep",
      repo: "Mergit.Demo",
      issue: 99,
      url: "https://github.com/Odiseo159-Beep/Mergit.Demo/issues/99",
    },
  );
});

test("rejects anything that is not a string", () => {
  for (const bad of [1, 1n, null, undefined, true, {}, ["put 1 ETH on https://github.com/owner/repo/issues/1"]]) {
    assert.throws(() => parseFundCommand(bad), TypeError);
  }
});

test("rejects sentences that do not match the pattern", () => {
  for (const bad of [
    "",
    "   ",
    "0.0005 ETH on https://github.com/owner/repo/issues/12",
    "send 0.0005 ETH on https://github.com/owner/repo/issues/12",
    "put 0.0005 BTC on https://github.com/owner/repo/issues/12",
    "put 0.0005 ETH https://github.com/owner/repo/issues/12",
    "put 0.0005ETH on https://github.com/owner/repo/issues/12",
    "put ETH on https://github.com/owner/repo/issues/12",
    "put 0.0005 ETH on",
    "put 0.0005 ETH on https://github.com/owner/repo/issues/12 please",
    "put 1 000 ETH on https://github.com/owner/repo/issues/12",
  ]) {
    assert.throws(() => parseFundCommand(bad), RangeError);
  }
});

test("rejects links that are not GitHub issue links", () => {
  for (const link of [
    "https://github.com/owner/repo/pull/12",
    "https://github.com/owner/repo/pulls",
    "https://github.com/owner/repo",
    "https://github.com/owner",
    "https://github.com/owner/repo/issues",
    "https://github.com/owner/repo/issues/",
    "https://github.com/owner/repo/issues/12/timeline",
    "https://github.com/owner/repo/ISSUES/12",
    "https://gitlab.com/owner/repo/issues/12",
    "gitlab.com/owner/repo/issues/12",
    "https://gist.github.com/owner/repo/issues/12",
    "https://github.com.evil.com/owner/repo/issues/12",
    "ftp://github.com/owner/repo/issues/12",
  ]) {
    assert.throws(
      () => parseFundCommand(`put 0.0005 ETH on ${link}`),
      RangeError,
    );
  }
});

test("rejects issue numbers that are not positive whole numbers", () => {
  for (const link of [
    "https://github.com/owner/repo/issues/0",
    "https://github.com/owner/repo/issues/00",
    "https://github.com/owner/repo/issues/-1",
    "https://github.com/owner/repo/issues/1.5",
    "https://github.com/owner/repo/issues/12abc",
    "https://github.com/owner/repo/issues/new",
    "https://github.com/owner/repo/issues/9007199254740992",
    "https://github.com/owner/repo/issues/99999999999999999999",
  ]) {
    assert.throws(
      () => parseFundCommand(`put 0.0005 ETH on ${link}`),
      RangeError,
    );
  }
});
