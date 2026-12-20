# @centralmacatuba/mcp

## 0.1.2

### Patch Changes

- ca6cbb8: Adiciona o entrypoint Cloudflare Workers (`@centralmacatuba/mcp/worker`) com transporte Streamable HTTP WebStandard stateless, configuração pelo binding `env` e os 12 MCP Apps embutidos no bundle (sem leitura de disco). CLI/STDIO e o modo HTTP Node permanecem inalterados.

## 0.1.1

### Patch Changes

- 757b179: Adiciona o parâmetro `retorno` (`blob` ou `url`) à ferramenta `calendario.gerar`: para PDF/PNG, `retorno=url` devolve JSON com a URL pública padronizada do arquivo no R2 em vez do arquivo incorporado. O padrão continua sendo o arquivo (`blob`).

## 0.1.0

Primeira versão publicada do servidor MCP TypeScript da Central Macatuba.

### Minor Changes

- Adiciona cinco interfaces MCP Apps: Calendário, Novidades, Docs, Jogos e Streaming, com recursos UI e ferramentas associadas, totalizando doze interfaces autocontidas.

### Patch Changes

- Alinha as ferramentas e interfaces MCP ao OpenAPI público 1.1.2, incluindo listagem paginada de Serviços, validação de filtros geográficos e por categoria, controles de paginação nos MCP Apps e consentimento SOS pelo cabeçalho HTTP. A função `pendentes` de `links.verificar` não é exposta: solicitações pendentes são privadas, para moderação.
- Adiciona suporte a respostas PDF e PNG na ferramenta `calendario.gerar`.
- Publica sobre o SDK `@centralmacatuba/api@0.1.0` já disponível no npm, com `pnpm-lock.yaml` versionado e instalação frozen na CI.
