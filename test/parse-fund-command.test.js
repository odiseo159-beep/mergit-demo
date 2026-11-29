import { test } from "node:test";
import assert from "node:assert/strict";
import { parseFundCommand } from "../src/parse-fund-command.js";

test("parses a canonical fund command", () => {
  const result = parseFundCommand(
    "put 0.0005 ETH on https://github.com/owner/repo/issues/12",
  );
  assert.deepEqual(result, {
    wei: 500_000_000_000_000n,
    owner: "owner",
    repo: "repo",
    issue: 12,
    url: "https://github.com/owner/repo/issues/12",
  });
  assert.equal(typeof result.wei, "bigint");
  assert.equal(Number.isInteger(result.issue), true);
});

test("parses whole numbers, 1 wei, and large amounts as bigint", () => {
  assert.equal(
    parseFundCommand("put 1 ETH on https://github.com/owner/repo/issues/1").wei,
    10n ** 18n,
  );
  assert.equal(
    parseFundCommand("put 0.000000000000000001 ETH on https://github.com/owner/repo/issues/1").wei,
    1n,
  );
  assert.equal(
    parseFundCommand("put 1000000 ETH on https://github.com/owner/repo/issues/1").wei,
    1_000_000n * 10n ** 18n,
  );
  assert.equal(
    parseFundCommand("put 1.5000 ETH on https://github.com/owner/repo/issues/1").wei,
    1_500_000_000_000_000_000n,
  );
});

test("accepts case-insensitive keywords and extra whitespace", () => {
  const cases = [
    "PUT 0.5 eth ON https://github.com/owner/repo/issues/12",
    "Put 0.5 Eth oN https://github.com/owner/repo/issues/12",
    "   put   0.5    ETH   on   https://github.com/owner/repo/issues/12   ",
    "\tput\t0.5\tETH\ton\thttps://github.com/owner/repo/issues/12\n",
  ];
  for (const input of cases) {
    assert.deepEqual(parseFundCommand(input), {
      wei: 500_000_000_000_000_000n,
      owner: "owner",
      repo: "repo",
      issue: 12,
      url: "https://github.com/owner/repo/issues/12",
    });
  }
});

test("normalizes scheme, www subdomain, trailing slash, query params, and fragment", () => {
  const variants = [
    "http://github.com/owner/repo/issues/12",
    "https://www.github.com/owner/repo/issues/12",
    "http://www.github.com/owner/repo/issues/12",
    "github.com/owner/repo/issues/12",
    "www.github.com/owner/repo/issues/12",
    "HTTPS://WWW.GitHub.COM/owner/repo/issues/12",
    "https://github.com/owner/repo/issues/12/",
    "https://github.com/owner/repo/issues/12?foo=bar&baz=1",
    "github.com/owner/repo/issues/12?redirect=https://example.com&user=@alice",
    "https://github.com/owner/repo/issues/12#issuecomment-123",
    "https://github.com/owner/repo/issues/12/?foo=bar#issuecomment-123",
    "https://github.com:443/owner/repo/issues/12",
  ];
  for (const link of variants) {
    assert.deepEqual(parseFundCommand(`put 0.0005 ETH on ${link}`), {
      wei: 500_000_000_000_000n,
      owner: "owner",
      repo: "repo",
      issue: 12,
      url: "https://github.com/owner/repo/issues/12",
    });
  }
});

test("preserves owner and repo casing and supports valid GitHub identifier characters", () => {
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
  assert.deepEqual(
    parseFundCommand("put 1 ETH on https://github.com/my_org/.github/issues/1"),
    {
      wei: 10n ** 18n,
      owner: "my_org",
      repo: ".github",
      issue: 1,
      url: "https://github.com/my_org/.github/issues/1",
    },
  );
});

test("rejects anything that is not a string with TypeError", () => {
  for (const bad of [
    1,
    1n,
    null,
    undefined,
    true,
    {},
    ["put 1 ETH on https://github.com/owner/repo/issues/1"],
  ]) {
    assert.throws(() => parseFundCommand(bad), TypeError);
  }
});

test("rejects strings that do not match the command structure with RangeError", () => {
  for (const bad of [
    "",
    "   ",
    "\t\n",
    "0.5 ETH on https://github.com/owner/repo/issues/12",
    "send 0.5 ETH on https://github.com/owner/repo/issues/12",
    "put 0.5 BTC on https://github.com/owner/repo/issues/12",
    "put 0.5 ETH https://github.com/owner/repo/issues/12",
    "put 0.5ETH on https://github.com/owner/repo/issues/12",
    "put ETH on https://github.com/owner/repo/issues/12",
    "put 0.5 ETH on",
    "put 0.5 ETH on https://github.com/owner/repo/issues/12 please",
    "put 1 000 ETH on https://github.com/owner/repo/issues/12",
  ]) {
    assert.throws(() => parseFundCommand(bad), RangeError);
  }
});

test("rejects zero, negative, or invalid ETH amounts with RangeError", () => {
  for (const zero of ["0", "0.0", "0.000000000000000000"]) {
    assert.throws(
      () => parseFundCommand(`put ${zero} ETH on https://github.com/owner/repo/issues/12`),
      (err) => err instanceof RangeError && err.message === "amount cannot be zero",
    );
  }
  for (const badAmount of [
    "-1",
    "-0.5",
    "1e-3",
    "1E3",
    "1.0000000000000000001",
    "abc",
    ".5",
    "1.",
    "+1",
    "0x10",
    "1.2.3",
  ]) {
    assert.throws(
      () => parseFundCommand(`put ${badAmount} ETH on https://github.com/owner/repo/issues/12`),
      RangeError,
    );
  }
});

test("rejects non-github hosts and invalid URL schemes or syntax with RangeError", () => {
  for (const badLink of [
    "https://gitlab.com/owner/repo/issues/12",
    "https://gist.github.com/owner/repo/issues/12",
    "https://api.github.com/owner/repo/issues/12",
    "https://notgithub.com/owner/repo/issues/12",
    "https://github.com.evil.com/owner/repo/issues/12",
    "gitlab.com/owner/repo/issues/12",
    "ftp://github.com/owner/repo/issues/12",
    "git://github.com/owner/repo/issues/12",
    "http:///github.com/owner/repo/issues/12",
    "//github.com/owner/repo/issues/12",
    "/owner/repo/issues/12",
    "github.com\\owner\\repo\\issues\\12",
    "https://user:pass@github.com/owner/repo/issues/12",
    "https://@github.com/owner/repo/issues/12",
    "https://github.com/owner/repo/pull/../issues/12",
    "https://[invalid/owner/repo/issues/12",
    "javascript:alert(1)",
    "https://github.com:8080/owner/repo/issues/12",
    "github.com:8080/owner/repo/issues/12",
  ]) {
    assert.throws(
      () => parseFundCommand(`put 0.0005 ETH on ${badLink}`),
      RangeError,
    );
  }
});

test("rejects pull requests, commits, non-issue paths, and invalid issue numbers with RangeError", () => {
  for (const badLink of [
    "https://github.com/owner/repo/pull/12",
    "https://github.com/owner/repo/pulls",
    "https://github.com/owner/repo/commit/abc123def",
    "https://github.com/owner/repo/commits/main",
    "https://github.com/owner/repo/discussions/12",
    "https://github.com/owner/repo",
    "https://github.com/owner",
    "https://github.com/",
    "https://github.com/owner/repo/issues",
    "https://github.com/owner/repo/issues/",
    "https://github.com/owner/repo/issues/12/timeline",
    "https://github.com/owner/repo/issues/12//",
    "https://github.com/owner//repo/issues/12",
    "https://github.com/owner/repo/ISSUES/12",
    "https://github.com/owner%201/repo/issues/12",
    "https://github.com/owner/repo!/issues/12",
    "https://github.com/owner/repo/issues/0",
    "https://github.com/owner/repo/issues/00",
    "https://github.com/owner/repo/issues/012",
    "https://github.com/owner/repo/issues/-1",
    "https://github.com/owner/repo/issues/1.5",
    "https://github.com/owner/repo/issues/12abc",
    "https://github.com/owner/repo/issues/new",
    "https://github.com/owner/repo/issues/9007199254740992",
    "https://github.com/owner/repo/issues/99999999999999999999",
  ]) {
    assert.throws(
      () => parseFundCommand(`put 0.0005 ETH on ${badLink}`),
      RangeError,
    );
  }

  assert.equal(
    parseFundCommand(
      "put 0.0005 ETH on https://github.com/owner/repo/issues/9007199254740991",
    ).issue,
    9007199254740991,
  );
});
