import { describe, expect, it, vi } from "vitest";
import type { McpServer } from "@modelcontextprotocol/server";

const mocks = vi.hoisted(() => ({ register: vi.fn() }));
vi.mock("@modelcontextprotocol/ext-apps/server", () => ({
  RESOURCE_MIME_TYPE: "text/html;profile=mcp-app",
  registerAppResource: mocks.register
}));
import { APP_RESOURCES, readAppHtml, registerAppResources } from "../src/apps.js";

describe("app resource loading and registration", () => {
  it("decodes the embedded compiled HTML without filesystem access", async () => {
    for (const app of APP_RESOURCES) {
      const html = await readAppHtml(app.file);
      expect(html).toContain("<html");
      expect(html).toContain("data-mcp-app");
      expect(html).not.toContain("/src/catalog.ts");
    }
  });

  it("caches the decoded HTML per file", () => {
    expect(readAppHtml("tempo.html")).toBe(readAppHtml("tempo.html"));
  });

  it("rejects files outside the allowlist", async () => {
    await expect(readAppHtml("../secret.html")).rejects.toThrow("não pertence à lista");
    await expect(readAppHtml("desconhecido.html")).rejects.toThrow("não pertence à lista");
  });

  it("registers each app and returns HTML with its own URI and MIME type", async () => {
    const server = {} as McpServer;
    registerAppResources(server);
    expect(mocks.register).toHaveBeenCalledTimes(APP_RESOURCES.length);
    for (const [index, app] of APP_RESOURCES.entries()) {
      const [registeredServer, name, uri, metadata, handler] = mocks.register.mock.calls[index]!;
      expect([registeredServer, name, uri]).toEqual([server, app.name, app.uri]);
      expect(metadata).toEqual({ description: app.description, mimeType: "text/html;profile=mcp-app" });
      const result = await handler();
      expect(result.contents[0].uri).toBe(app.uri);
      expect(result.contents[0].mimeType).toBe("text/html;profile=mcp-app");
      expect(result.contents[0].text).toContain("data-mcp-app");
    }
  });
});
