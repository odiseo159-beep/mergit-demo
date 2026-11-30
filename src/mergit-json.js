export function validateMergitJson(config) {
  if (typeof config !== 'object' || config === null || Array.isArray(config)) return ["config must be a plain object"];
  const problems = [];
  for (const key of Object.keys(config)) {
    if (key !== "wallets" && key !== "funders") problems.push(`unallowed key: ${key}`);
  }
  if (config.wallets !== undefined) {
    if (typeof config.wallets !== 'object' || config.wallets === null || Array.isArray(config.wallets)) problems.push("wallets must be a plain object");
    else {
      for (const [login, address] of Object.entries(config.wallets)) {
        if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(login)) problems.push(`invalid login: ${login}`);
        if (typeof address !== 'string' || !/^0x[0-9a-fA-F]{40}$/.test(address)) problems.push(`invalid address for ${login}: ${address}`);
      }
    }
  }
  if (config.funders !== undefined) {
    if (!Array.isArray(config.funders)) problems.push("funders must be an array");
    else {
      for (const address of config.funders) {
        if (typeof address !== 'string' || !/^0x[0-9a-fA-F]{40}$/.test(address)) problems.push(`invalid funder address: ${address}`);
      }
    }
  }
  return problems;
}
