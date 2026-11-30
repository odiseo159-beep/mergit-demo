import { test } from "node:test";
import assert from "node:assert/strict";
import { validateMergitJson } from "../src/mergit-json.js";

test("validateMergitJson returns empty array for valid config", () => {
  const valid = {
    wallets: { "odiseo159-beep": "0x23E8541dA96158d342477D694274E27639807686" },
    funders: ["0x23E8541dA96158d342477D694274E27639807686"]
  };
  assert.deepEqual(validateMergitJson(valid), []);
});

test("validateMergitJson returns problems for unknown keys and non-object", () => {
  assert.equal(validateMergitJson(null).length, 1);
  assert.equal(validateMergitJson("string").length, 1);
  assert.equal(validateMergitJson([]).length, 1);

  const unknown = validateMergitJson({ other: 123 });
  assert.ok(unknown.some(p => p.includes("unknown key")));
});

test("validateMergitJson checks wallets structure, logins and addresses", () => {
  const badWallets = validateMergitJson({
    wallets: {
      "-badlogin": "0x123",
      "valid-login": "0x23E8541dA96158d342477D694274E27639807686",
      "bad--login": "0x23E8541dA96158d342477D694274E27639807686",
      "login-": "0x23E8541dA96158d342477D694274E27639807686"
    }
  });
  assert.equal(badWallets.length, 4); // 3 bad logins + 1 bad address
});

test("validateMergitJson checks funders array and addresses", () => {
  const badFunders = validateMergitJson({
    funders: ["not-an-address", "0x23E8541dA96158d342477D694274E27639807686"]
  });
  assert.equal(badFunders.length, 1);
  assert.ok(badFunders[0].includes("invalid funder address"));
});
