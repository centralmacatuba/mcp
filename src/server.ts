import { McpServer } from "@modelcontextprotocol/server";
import { createApiClient } from "./api.js";
import { registerApiTools } from "./tools.js";
import { registerAppResources } from "./apps.js";
import { PACKAGE_VERSION } from "./version.js";

/** Creates an MCP server and registers its public API tools and UI resources. */
export function createMcpServer() {
  const server = new McpServer({
    name: "centralmacatuba-mcp",
    version: PACKAGE_VERSION,
    title: "Central Macatuba - MCP"
  });

  registerAppResources(server);
  registerApiTools(server, createApiClient());
  return server;
}
