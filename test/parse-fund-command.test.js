import { test } from "node:test";
import assert from "node:assert/strict";
import { parseFundCommand } from "../src/parse-fund-command.js";

test("parses an ETH amount and GitHub issue", () => {
  assert.deepEqual(
    parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/issues/12"),
    {
      wei: 500_000_000_000_000n,
      owner: "owner",
      repo: "repo",
      issue: 12,
      url: "https://github.com/owner/repo/issues/12",
    },
  );
});

test("accepts case and whitespace variations and cleans URL variants", () => {
  assert.equal(
    parseFundCommand("  PuT 1.5 eTh oN www.github.com/owner/repo/issues/12/?q=1#top  ").url,
    "https://github.com/owner/repo/issues/12",
  );
  assert.equal(
    parseFundCommand("put 1 ETH on github.com/owner/repo/issues/3").issue,
    3,
  );
});

test("rejects invalid commands, links, and zero amounts", () => {
  for (const bad of [
    "put 0 ETH on github.com/owner/repo/issues/12",
    "put 1 ETH on github.com/owner/repo/pull/12",
    "put 1 ETH on example.com/owner/repo/issues/12",
    "put 1 ETH on github.com/owner/repo/issues/",
    "fund 1 ETH on github.com/owner/repo/issues/12",
    1,
  ]) {
    assert.throws(() => parseFundCommand(bad), bad === 1 ? TypeError : RangeError);
  }
});
