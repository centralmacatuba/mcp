import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/server";
import { loadConfig, type McpConfig, type McpEnv } from "./config.js";
import { createMcpServer } from "./server.js";

/**
 * Cloudflare Workers entrypoint for the Central Macatuba MCP server.
 *
 * Stateless Streamable HTTP at /mcp, mirroring the Node HTTP transport:
 * exact host allowlist (MCP_ALLOWED_HOSTS), browser origins only when
 * explicitly allowed (MCP_ALLOWED_ORIGINS), 1 MiB request body bound.
 * Configuration comes from the Worker env binding, never process.env.
 *
 * Deploy this package's own wrangler.jsonc, or import the handler:
 *
 * ```ts
 * import worker from "@centralmacatuba/mcp/worker";
 * export default worker;
 * ```
 */
export interface WorkerEnv extends Record<string, string | undefined> {
  CM_API_BASE_URL?: string;
  CM_API_TIMEOUT_MS?: string;
  MCP_ALLOWED_HOSTS?: string;
  MCP_ALLOWED_ORIGINS?: string;
}

function reject(status: number, message: string): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

function corsHeaders(origin: string): Record<string, string> {
  return {
    "access-control-allow-origin": origin,
    "access-control-allow-methods": "GET, POST, DELETE, OPTIONS",
    "access-control-allow-headers":
      "authorization, content-type, last-event-id, mcp-method, mcp-name, mcp-protocol-version, mcp-session-id",
    "access-control-expose-headers": "mcp-protocol-version, mcp-session-id",
    vary: "Origin"
  };
}

/** Handles one fetch request against an already-loaded config. */
export async function handleWorkerRequest(request: Request, config: McpConfig): Promise<Response> {
  const url = new URL(request.url);
  if (url.pathname !== "/mcp") return reject(404, "Not found");

  const host = url.hostname.toLowerCase();
  if (!config.allowedHosts.has("*") && !config.allowedHosts.has(host)) {
    return reject(421, "Misdirected request");
  }

  const origin = request.headers.get("origin")?.toLowerCase();
  if (origin && !config.allowedOrigins.has(origin)) return reject(403, "Origin not allowed");
  const extraHeaders = origin ? corsHeaders(origin) : undefined;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: { "cache-control": "no-store", ...extraHeaders } });
  }
  if (!["GET", "POST", "DELETE"].includes(request.method)) {
    const response = reject(405, "Method not allowed");
    response.headers.set("allow", "GET, POST, DELETE, OPTIONS");
    return response;
  }

  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    maxRequestBodySize: 1_048_576
  });
  const server = createMcpServer(config);
  try {
    await server.connect(transport);
    const response = await transport.handleRequest(request);
    if (!extraHeaders) return response;
    const headers = new Headers(response.headers);
    for (const [name, value] of Object.entries(extraHeaders)) headers.set(name, value);
    return new Response(response.body, { status: response.status, headers });
  } catch {
    return reject(500, "MCP request failed");
  }
  // No explicit close: the response body may still be streaming (SSE), and
  // the stateless per-request server/transport are garbage-collected with it.
}

/** Builds a fetch handler bound to a fixed env, for tests and custom deploys. */
export function createWorkerHandler(env: McpEnv = {}) {
  const config = loadConfig(env);
  return (request: Request): Promise<Response> => handleWorkerRequest(request, config);
}

export default {
  fetch(request: Request, env: WorkerEnv): Promise<Response> {
    return handleWorkerRequest(request, loadConfig(env));
  }
};
