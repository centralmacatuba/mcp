---
name: centralmacatuba-mcp
description: Use the official Central Macatuba - MCP servers to consult public digital services and information.
---

# Central Macatuba - MCP

Use the configured Central Macatuba - MCP connection to access the project's public digital services.

## Available connections

- `centralmacatuba-mcp`: local TypeScript server over STDIO, launched through the primary `centralmacatuba-mcp` executable from the published `@centralmacatuba/mcp` npm package. `cm-mcp` is an equivalent executable alias.
- `centralmacatuba-mcp-worker`: production Cloudflare Worker server over Streamable HTTP at `https://mcp.centralmacatuba.qzz.io/mcp`.

These are two implementations of the Central Macatuba - MCP service, not separate service catalogs. Their tool names overlap. Treat them as alternative connections: use one implementation for a given operation and do not call both merely to duplicate the same request.

## Selection guidance

- Invoke the primary executable as `npx --yes --package @centralmacatuba/mcp@0.1.2 centralmacatuba-mcp --transport stdio`; use `cm-mcp` only as an equivalent alias when configuring a local installation.
- Prefer the TypeScript STDIO server from `@centralmacatuba/mcp@0.1.2`, published to npm; its dependency is `@centralmacatuba/api@0.1.1`.
- Use the Worker Streamable HTTP server when the local package is not installed or when a remote connection is preferable.
- Do not assume every tool has identical output formats across implementations. In particular, calendar generation has implementation-specific output formats; inspect the selected tool's schema and result.
- Use only the public operations exposed by the servers. Do not attempt to access private or administrative APIs, secrets, or internal infrastructure.

## Availability

The local STDIO entry requires Node.js and `@centralmacatuba/mcp@0.1.2` from npm (which pulls `@centralmacatuba/api@0.1.1`). The APM manifest configures the command; it does not publish the package.

The remote Worker entry requires network access to the production endpoint. No private API key is declared by this package.
