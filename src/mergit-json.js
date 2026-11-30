function isPlainObject(val) {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}

function isValidLogin(login) {
  if (typeof login !== "string") return false;
  if (login.length < 1 || login.length > 39) return false;
  if (login.startsWith("-") || login.endsWith("-")) return false;
  if (login.includes("--")) return false;
  return /^[a-zA-Z0-9-]+$/.test(login);
}

function isValidAddress(addr) {
  if (typeof addr !== "string") return false;
  return /^0x[0-9a-fA-F]{40}$/.test(addr);
}

/**
 * Validates a mergit.json config object and returns a list of problem strings. Never throws.
 * @param {unknown} config
 * @returns {string[]}
 */
export function validateMergitJson(config) {
  const problems = [];
  if (!isPlainObject(config)) {
    return ["config must be a plain object"];
  }

  const allowedKeys = new Set(["wallets", "funders"]);
  for (const key of Object.keys(config)) {
    if (!allowedKeys.has(key)) {
      problems.push(`unknown key: ${key}`);
    }
  }

  if ("wallets" in config) {
    if (!isPlainObject(config.wallets)) {
      problems.push("wallets must be an object");
    } else {
      for (const [login, address] of Object.entries(config.wallets)) {
        if (!isValidLogin(login)) {
          problems.push(`invalid GitHub login: ${login}`);
        }
        if (!isValidAddress(address)) {
          problems.push(`invalid address for ${login}: ${address}`);
        }
      }
    }
  }

  if ("funders" in config) {
    if (!Array.isArray(config.funders)) {
      problems.push("funders must be an array");
    } else {
      for (let i = 0; i < config.funders.length; i++) {
        const item = config.funders[i];
        if (!isValidAddress(item)) {
          problems.push(`invalid funder address at index ${i}: ${item}`);
        }
      }
    }
  }

  return problems;
}
