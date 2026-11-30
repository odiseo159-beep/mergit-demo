import { test } from 'node:test';
import assert from 'node:assert';
import { parseIssueUrl } from '../src/issue-url.js';
test('parseIssueUrl', () => {
  assert.deepStrictEqual(parseIssueUrl("https://github.com/odiseo159-beep/mergit-demo/issues/6"), { owner: "odiseo159-beep", repo: "mergit-demo", number: 6 });
  assert.deepStrictEqual(parseIssueUrl("github.com/o/r/issues/1"), { owner: "o", repo: "r", number: 1 });
  assert.deepStrictEqual(parseIssueUrl("www.github.com/o/r/issues/1/"), { owner: "o", repo: "r", number: 1 });
  assert.deepStrictEqual(parseIssueUrl("https://github.com/o/r/issues/1#issuecomment-123"), { owner: "o", repo: "r", number: 1 });
  assert.strictEqual(parseIssueUrl("https://github.com/o/r/pull/5"), null);
  assert.strictEqual(parseIssueUrl("https://gitlab.com/o/r/issues/6"), null);
  assert.strictEqual(parseIssueUrl("https://github.com/o/r/issues/"), null);
  assert.strictEqual(parseIssueUrl(123), null);
});
