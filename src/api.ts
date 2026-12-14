import { CentralMacatubaSDK } from "@centralmacatuba/api";
import { loadConfig } from "./config.js";

/** Creates the public API SDK client using the validated process configuration. */
export function createApiClient() {
  const config = loadConfig();
  return new CentralMacatubaSDK({
    baseUrl: config.apiBaseUrl,
    timeoutMs: config.apiTimeoutMs
  });
}
