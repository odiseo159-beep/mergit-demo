import { test } from 'node:test';
import assert from 'node:assert';
import { parseFundCommand } from '../src/parse-fund-command.js';
test('parseFundCommand', () => {
  assert.deepStrictEqual(parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/issues/12"), { wei: 500000000000000n, owner: "owner", repo: "repo", issue: 12, url: "https://github.com/owner/repo/issues/12" });
  assert.deepStrictEqual(parseFundCommand("  PUT 0.0005 eth ON github.com/owner/repo/issues/12/  "), { wei: 500000000000000n, owner: "owner", repo: "repo", issue: 12, url: "https://github.com/owner/repo/issues/12" });
  assert.throws(() => parseFundCommand("put 0 ETH on https://github.com/owner/repo/issues/12"), RangeError);
  assert.throws(() => parseFundCommand("put 0.0005 ETH on https://github.com/owner/repo/pull/12"), RangeError);
  assert.throws(() => parseFundCommand(123), TypeError);
});
