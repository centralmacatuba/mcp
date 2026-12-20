import { CentralMacatubaSDK } from "@centralmacatuba/api";
import { loadConfig, type McpConfig } from "./config.js";

/** Creates the public API SDK client from the given or process configuration. */
export function createApiClient(config: McpConfig = loadConfig()) {
  return new CentralMacatubaSDK({
    baseUrl: config.apiBaseUrl,
    timeoutMs: config.apiTimeoutMs
  });
}
