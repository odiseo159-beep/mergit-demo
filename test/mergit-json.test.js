import { test } from "node:test";
import assert from "node:assert/strict";
import { validateMergitJson } from "../src/mergit-json.js";

test("returns empty array for valid config with wallets", () => {
  const config = {
    wallets: {
      "odiseo159-beep": "0x23E8541dA96158d342477D694274E27639807686",
    },
  };
  assert.deepEqual(validateMergitJson(config), []);
});

test("returns empty array for valid config with funders and empty config", () => {
  assert.deepEqual(validateMergitJson({}), []);
  assert.deepEqual(
    validateMergitJson({
      funders: ["0x23E8541dA96158d342477D694274E27639807686"],
    }),
    [],
  );
});

test("rejects config that is not a plain object", () => {
  for (const bad of [null, undefined, 42, "string", [], true]) {
    const problems = validateMergitJson(bad);
    assert.equal(problems.length > 0, true);
    assert.equal(typeof problems[0], "string");
  }
});

test("reports unknown keys", () => {
  const problems = validateMergitJson({
    wallets: {},
    unknownKey: 123,
    another: "val",
  });
  assert.deepEqual(problems, [
    'unknown key "unknownKey"',
    'unknown key "another"',
  ]);
});

test("validates wallets field type and contents", () => {
  assert.deepEqual(validateMergitJson({ wallets: [] }), [
    "wallets must be an object",
  ]);
  assert.deepEqual(validateMergitJson({ wallets: null }), [
    "wallets must be an object",
  ]);

  // Invalid logins
  const badLogins = ["", "-start", "end-", "a".tag || "a".repeat(40), "inv@lid", "a_b"];
  for (const login of badLogins) {
    if (login === "inv@lid" || login === "-start" || login === "end-" || login === "" || login.length > 39) {
      const problems = validateMergitJson({
        wallets: { [login]: "0x23E8541dA96158d342477D694274E27639807686" },
      });
      assert.equal(problems.length > 0, true);
    }
  }

  // Invalid addresses in wallets
  const badAddresses = ["0x123", "23E8541dA96158d342477D694274E27639807686", "0x23E8541dA96158d342477D694274E2763980768G", 123];
  for (const addr of badAddresses) {
    const problems = validateMergitJson({
      wallets: { "validlogin": addr },
    });
    assert.equal(problems.length > 0, true);
  }
});

test("validates funders field type and contents", () => {
  assert.deepEqual(validateMergitJson({ funders: "not-an-array" }), [
    "funders must be an array",
  ]);

  const problems = validateMergitJson({
    funders: [
      "0x23E8541dA96158d342477D694274E27639807686",
      "invalid-address",
    ],
  });
  assert.deepEqual(problems, ["invalid funder address at index 1"]);
});

test("reports multiple problems and never throws", () => {
  assert.doesNotThrow(() => {
    const problems = validateMergitJson({
      wallets: {
        "-invalid": "short",
      },
      funders: ["bad"],
      badRootKey: true,
    });
    assert.equal(problems.length >= 3, true);
  });
});