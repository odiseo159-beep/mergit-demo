// Validates a mergit.json configuration object.

const GITHUB_LOGIN_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;
const ETH_ADDRESS_PATTERN = /^0x[0-9a-fA-F]{40}$/;

/**
 * Checks a mergit.json configuration object before it is committed.
 * @param {any} config the configuration to validate
 * @returns {string[]} list of problems, empty when it is fine
 */
export function validateMergitJson(config) {
  const problems = [];

  if (config === null || typeof config !== "object" || Array.isArray(config)) {
    return ["config must be a plain object"];
  }

  const allowedKeys = ["wallets", "funders"];
  const keys = Object.keys(config);
  for (const key of keys) {
    if (!allowedKeys.includes(key)) {
      problems.push(`unknown key "${key}"`);
    }
  }

  if (Object.prototype.hasOwnProperty.call(config, "wallets")) {
    const wallets = config.wallets;
    if (wallets === null || typeof wallets !== "object" || Array.isArray(wallets)) {
      problems.push("wallets must be an object");
    } else {
      for (const [login, address] of Object.entries(wallets)) {
        if (!GITHUB_LOGIN_PATTERN.test(login)) {
          problems.push(`invalid wallet login "${login}"`);
        }
        if (typeof address !== "string" || !ETH_ADDRESS_PATTERN.test(address)) {
          problems.push(`invalid wallet address for "${login}"`);
        }
      }
    }
  }

  if (Object.prototype.hasOwnProperty.call(config, "funders")) {
    const funders = config.funders;
    if (!Array.isArray(funders)) {
      problems.push("funders must be an array");
    } else {
      for (let i = 0; i < funders.length; i++) {
        const address = funders[i];
        if (typeof address !== "string" || !ETH_ADDRESS_PATTERN.test(address)) {
          problems.push(`invalid funder address at index ${i}`);
        }
      }
    }
  }

  return problems;
}