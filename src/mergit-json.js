// validateMergitJson: checks a mergit.json config before it is committed.

const ADDRESS_REGEX = /^0x[0-9a-fA-F]{40}$/;
const ALLOWED_KEYS = new Set(["wallets", "funders"]);

function isValidLogin(login) {
  if (typeof login !== "string") return false;
  if (login.length < 1 || login.length > 39) return false;
  if (login.startsWith("-") || login.endsWith("-")) return false;
  if (login.includes("--")) return false;
  return /^[a-zA-Z0-9-]+$/.test(login);
}

function isValidAddress(address) {
  return typeof address === "string" && ADDRESS_REGEX.test(address);
}

/**
 * Validates a mergit.json config object.
 * @param {unknown} config - Parsed mergit.json content
 * @returns {string[]} List of problems (empty if valid). Never throws.
 */
export function validateMergitJson(config) {
  if (config === null || typeof config !== "object" || Array.isArray(config)) {
    return ["config must be a plain object"];
  }

  const problems = [];

  // Check allowed keys
  for (const key of Object.keys(config)) {
    if (!ALLOWED_KEYS.has(key)) {
      problems.push(`unknown key "${key}"`);
    }
  }

  // Check wallets
  if (config.wallets !== undefined) {
    if (config.wallets === null || typeof config.wallets !== "object" || Array.isArray(config.wallets)) {
      problems.push("wallets must be a plain object mapping logins to addresses");
    } else {
      for (const [login, address] of Object.entries(config.wallets)) {
        if (!isValidLogin(login)) {
          problems.push(`invalid GitHub login "${login}" in wallets`);
        }
        if (!isValidAddress(address)) {
          problems.push(`invalid address "${address}" for login "${login}" in wallets`);
        }
      }
    }
  }

  // Check funders
  if (config.funders !== undefined) {
    if (!Array.isArray(config.funders)) {
      problems.push("funders must be an array of addresses");
    } else {
      config.funders.forEach((address, index) => {
        if (!isValidAddress(address)) {
          problems.push(`invalid address "${address}" in funders at index ${index}`);
        }
      });
    }
  }

  return problems;
}
