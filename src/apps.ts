import type { McpServer } from "@modelcontextprotocol/server";
import { registerAppResource, RESOURCE_MIME_TYPE } from "@modelcontextprotocol/ext-apps/server";
import { APP_HTML_GZIP_BASE64 } from "./apps-html.js";

export const APP_RESOURCES = [
  { name: "Tempo Macatuba", uri: "ui://centralmacatuba/tempo", file: "tempo.html", description: "Painel interativo de dados climáticos." },
  { name: "Serviços Macatuba", uri: "ui://centralmacatuba/servicos", file: "servicos.html", description: "Catálogo interativo de serviços públicos." },
  { name: "Mapa Macatuba", uri: "ui://centralmacatuba/mapa", file: "mapa.html", description: "Consulta interativa de pontos e locais." },
  { name: "Jornal Macatuba", uri: "ui://centralmacatuba/jornal", file: "jornal.html", description: "Leitura das notícias publicadas." },
  { name: "Informações Macatuba", uri: "ui://centralmacatuba/informacoes", file: "informacoes.html", description: "Consulta de informações públicas." },
  { name: "Cursos - Serviços Macatuba", uri: "ui://centralmacatuba/servicos/cursos", file: "servicos/cursos.html", description: "Consulta de cursos e conteúdos educacionais." },
  { name: "SOS Macatuba", uri: "ui://centralmacatuba/sos", file: "sos.html", description: "Consulta informativa de alertas e orientações públicas." },
  { name: "Calendário Macatuba", uri: "ui://centralmacatuba/calendario", file: "calendario.html", description: "Calendário interativo com geração de calendário e consulta de eventos e datas." },
  { name: "Novidades", uri: "ui://centralmacatuba/novidades", file: "novidades.html", description: "Pesquisa novidades publicadas e consulta avisos ativos." },
  { name: "Docs - Serviços Macatuba", uri: "ui://centralmacatuba/servicos/docs", file: "servicos/docs.html", description: "Pesquisa e consulta documentos publicados nos Serviços Macatuba." },
  { name: "Jogos - Serviços Macatuba", uri: "ui://centralmacatuba/servicos/jogos", file: "servicos/jogos.html", description: "Pesquisa e consulta jogos do catálogo Serviços Macatuba." },
  { name: "Streaming - Serviços Macatuba", uri: "ui://centralmacatuba/servicos/streaming", file: "servicos/streaming.html", description: "Consulta rádios, podcasts, TV, vídeos, câmeras e transmissões ao vivo." }
] as const;

export type AppResourceUri = (typeof APP_RESOURCES)[number]["uri"];

const decodedApps = new Map<string, Promise<string>>();

/**
 * Returns the compiled standalone HTML for an allowlisted MCP App, decoded
 * from the gzip+base64 bundle embedded in the package (src/apps-html.ts).
 * No filesystem access, so the same code runs on Node and Cloudflare Workers.
 * Rejects filenames outside APP_RESOURCES. Decoded HTML is cached per file.
 */
export function readAppHtml(file: string): Promise<string> {
  if (!APP_RESOURCES.some((resource) => resource.file === file)) {
    return Promise.reject(
      new Error(`MCP App HTML "${file}" não pertence à lista de recursos permitidos.`)
    );
  }
  let decoded = decodedApps.get(file);
  if (!decoded) {
    decoded = (async () => {
      const encoded = APP_HTML_GZIP_BASE64[file];
      if (!encoded) throw new Error(`MCP App HTML "${file}" não está embutido no pacote.`);
      const bytes = Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0));
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Response(stream).text();
    })();
    decodedApps.set(file, decoded);
  }
  return decoded;
}

/** Registers all allowlisted MCP App HTML resources on the server. */
export function registerAppResources(server: McpServer): void {
  for (const resource of APP_RESOURCES) {
    registerAppResource(
      server,
      resource.name,
      resource.uri,
      { description: resource.description, mimeType: RESOURCE_MIME_TYPE },
      async () => {
        const html = await readAppHtml(resource.file);
        return { contents: [{ uri: resource.uri, mimeType: RESOURCE_MIME_TYPE, text: html }] };
      }
    );
  }
}
