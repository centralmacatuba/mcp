import { beforeEach, describe, expect, it, vi } from "vitest";
import type { McpServer } from "@modelcontextprotocol/server";
import type { CentralMacatubaSDK } from "@centralmacatuba/api";
import { registerApiTools, registeredToolNames } from "../src/tools.js";

type ToolResult = {
  isError?: boolean;
  content: Array<{ type: string; text?: string; data?: string; resource?: { blob: string; uri: string; mimeType: string } }>;
  structuredContent?: unknown;
};
type Handler = (args: unknown) => Promise<ToolResult>;

describe("registered API tool handlers", () => {
  const handlers = new Map<string, Handler>();
  const requestWithMetadata = vi.fn();

  beforeEach(() => {
    handlers.clear();
    requestWithMetadata.mockReset();
    const server = {
      registerTool: (name: string, _config: unknown, handler: Handler) => handlers.set(name, handler)
    } as unknown as McpServer;
    registerApiTools(server, { requestWithMetadata } as unknown as CentralMacatubaSDK);
  });

  async function call(name: string, args: unknown = {}) {
    const handler = handlers.get(name);
    if (!handler) throw new Error(`Missing tool: ${name}`);
    return handler(args);
  }

  it("registers every public tool and forwards validated queries with fixed operations", async () => {
    expect([...handlers.keys()]).toEqual(registeredToolNames);
    requestWithMetadata.mockResolvedValue({ data: { items: ["example"] }, headers: new Headers() });
    const result = await call("servicos.obter", { id: 7, funcao: "tudo", ignored: "value" });
    expect(requestWithMetadata).toHaveBeenCalledWith("/api/servicos/verificar", { id: 7, funcao: "uma" });
    expect(result).toEqual({
      content: [{ type: "text", text: JSON.stringify({ items: ["example"] }, null, 2) }],
      structuredContent: { items: ["example"] }
    });
  });

  it("forwards the new paginated services search contract", async () => {
    requestWithMetadata.mockResolvedValue({ data: { items: [] }, headers: new Headers() });
    await call("servicos.pesquisar", { q: "cultura", campo: "nome", page: 2, limit: 50 });
    expect(requestWithMetadata).toHaveBeenCalledWith("/api/servicos/pesquisar", { q: "cultura", campo: "nome", page: 2, limit: 50 });
  });

  it("maps explicit SOS notification consent to the OpenAPI header, never a cookie or query parameter", async () => {
    requestWithMetadata.mockResolvedValue({ items: [] });
    await call("sos.listar", { page: 2, limit: 30, notificacaoAceita: true });
    expect(requestWithMetadata).toHaveBeenCalledWith("/api/sos/listar_alertas", { page: 2, limit: 30 }, {
      headers: { "X-CM-SOS-PERMISSION": "granted" }
    });
    requestWithMetadata.mockClear();
    await call("sos.listar", { page: 1, notificacaoAceita: false });
    expect(requestWithMetadata).toHaveBeenCalledWith("/api/sos/listar_alertas", { page: 1 });
  });

  it.each([
    ["jornal.pesquisar", {}],
    ["servicos.obter", { nome: "  " }],
    ["links.verificar", { funcao: "uma" }],
    ["calendario.gerar", { ano: 10000 }],
    ["calendario.gerar", { formato: "json", retorno: "url" }]
  ])("rejects invalid %s arguments without calling the API", async (name, args) => {
    expect(await call(name, args)).toEqual({
      isError: true,
      content: [{ type: "text", text: "Os parâmetros informados não são válidos para esta ferramenta." }]
    });
    expect(requestWithMetadata).not.toHaveBeenCalled();
  });

  it.each([
    [null, "null"],
    [[1, 2], "[\n  1,\n  2\n]"],
    [42, "42"],
    [undefined, "undefined"]
  ])("wraps a non-object result in structured content", async (value, text) => {
    requestWithMetadata.mockResolvedValue({ data: value, headers: new Headers() });
    expect(await call("ping", null)).toEqual({ content: [{ type: "text", text }], structuredContent: { data: value } });
    expect(requestWithMetadata).toHaveBeenCalledWith("/", {});
  });

  it("serializes bigint values in text output", async () => {
    requestWithMetadata.mockResolvedValue({ data: { count: 12n }, headers: new Headers() });
    const result = await call("ping");
    expect(result.content[0]?.text).toBe('{\n  "count": "12"\n}');
  });

  it("bounds serialized output at 100,000 characters", async () => {
    requestWithMetadata.mockResolvedValue({ data: "x".repeat(99_998), headers: new Headers() });
    expect((await call("ping")).isError).toBeUndefined();
    requestWithMetadata.mockResolvedValue({ data: "x".repeat(99_999), headers: new Headers() });
    expect(await call("ping")).toEqual({
      isError: true,
      content: [{ type: "text", text: "A resposta excedeu o limite de tamanho permitido para uma ferramenta MCP." }]
    });
  });

  it("converts calendar binary output and rejects unexpected or unsupported files", async () => {
    requestWithMetadata.mockResolvedValue({ data: new Blob(["png"], { type: "image/png" }), headers: new Headers() });
    const png = await call("calendario.gerar", { ano: 2026, formato: "png" });
    const data = Buffer.from("png").toString("base64");
    expect(requestWithMetadata).toHaveBeenCalledWith("/api/calendario/gerar", { ano: 2026, formato: "png" });
    expect(png.content).toEqual([
      { type: "image", data, mimeType: "image/png" },
      { type: "resource", resource: { uri: "urn:centralmacatuba:calendario:calendario-2026.png", mimeType: "image/png", blob: data } }
    ]);
    expect(await call("ping")).toMatchObject({ isError: true, content: [{ text: expect.stringContaining("não oferece") }] });
    requestWithMetadata.mockResolvedValue({ data: new Blob(["x"], { type: "text/plain" }), headers: new Headers() });
    expect(await call("calendario.gerar")).toMatchObject({ isError: true, content: [{ text: "Formato binário de calendário não suportado." }] });
  });

  it("returns the standardized calendar file URL as structured JSON when retorno=url", async () => {
    const payload = { ano: 2026, formato: "png", url: "https://centralmacatuba.qzz.io/ARQUIVOS/IMAGENS/CALENDARIO/2026.png" };
    requestWithMetadata.mockResolvedValue({ data: payload, headers: new Headers() });
    const result = await call("calendario.gerar", { ano: 2026, formato: "png", retorno: "url" });
    expect(requestWithMetadata).toHaveBeenCalledWith("/api/calendario/gerar", { ano: 2026, formato: "png", retorno: "url" });
    expect(result).toEqual({
      content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
      structuredContent: payload
    });
  });

  it.each([
    [{ status: 503, message: "sensitive details" }, " (HTTP 503)"],
    [new Error("sensitive details"), ""],
    [{ status: "503" }, ""]
  ])("returns a sanitized API failure", async (error, status) => {
    requestWithMetadata.mockRejectedValue(error);
    expect(await call("ping")).toEqual({
      isError: true,
      content: [{ type: "text", text: `A consulta à API pública falhou${status}. Verifique os parâmetros ou tente novamente mais tarde.` }]
    });
  });
});
