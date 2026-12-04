---
name: centralmacatuba-mcp
description: Use the official Central Macatuba - MCP servers to consult public digital services and information.
---

# Central Macatuba - MCP

Use the configured Central Macatuba - MCP connection to access the project's public digital services.

## Available connections

- `centralmacatuba-mcp`: local TypeScript server over STDIO, launched through the published `@centralmacatuba/mcp` npm package.
- `centralmacatuba-mcp-php`: production PHP server over Streamable HTTP at `https://mcp.centralmacatuba.qzz.io/mcp`.

These are two implementations of the Central Macatuba - MCP service, not separate service catalogs. Their tool names overlap. Treat them as alternative connections: use one implementation for a given operation and do not call both merely to duplicate the same request.

## Selection guidance

- Prefer the TypeScript STDIO server for local use after `@centralmacatuba/mcp@0.1.0` is published and available from npm.
- Use the PHP Streamable HTTP server when the local package is not installed or when a remote connection is preferable.
- Do not assume every tool has identical output formats across implementations. In particular, calendar generation has implementation-specific output formats; inspect the selected tool's schema and result.
- Use only the public operations exposed by the servers. Do not attempt to access private or administrative APIs, secrets, or internal infrastructure.

## Availability

The local STDIO entry requires Node.js and the npm package `@centralmacatuba/mcp@0.1.0`. The APM manifest configures the command; the npm release must exist before the local server can start.

The remote PHP entry requires network access to the production endpoint. No private API key is declared by this package.
