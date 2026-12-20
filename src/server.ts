import { McpServer } from "@modelcontextprotocol/server";
import { createApiClient } from "./api.js";
import { registerApiTools } from "./tools.js";
import { registerAppResources } from "./apps.js";
import { PACKAGE_VERSION } from "./version.js";
import { loadConfig, type McpConfig } from "./config.js";

/**
 * Creates an MCP server and registers its public API tools and UI resources.
 * Pass a config built from the runtime env (Cloudflare Workers binding);
 * defaults to loading from process.env on Node.
 */
export function createMcpServer(config: McpConfig = loadConfig()) {
  const server = new McpServer({
    name: "centralmacatuba-mcp",
    version: PACKAGE_VERSION,
    title: "Central Macatuba - MCP"
  });

  registerAppResources(server);
  registerApiTools(server, createApiClient(config));
  return server;
}
