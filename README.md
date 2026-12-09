# @centralmacatuba/mcp

Servidor MCP oficial da **Central Macatuba**, escrito em TypeScript. Expõe ferramentas de consulta aos serviços públicos por meio do SDK oficial do Model Context Protocol e do SDK cliente `@centralmacatuba/api`.

> **Status:** implementação inicial em desenvolvimento. Não substitui automaticamente a implementação MCP PHP atualmente utilizada em produção. A migração depende de auditoria de paridade, conformidade e estabilidade.

## Arquitetura

```text
Cliente MCP
    │ MCP / Streamable HTTP ou STDIO
    ▼
@centralmacatuba/mcp
    │ métodos e allowlist do SDK
    ▼
@centralmacatuba/api
    │ HTTPS
    ▼
API Pública Central Macatuba
```

Este pacote não implementa uma segunda camada HTTP para os endpoints de dados. Toda consulta passa pelo SDK público. Não há acesso a APIs privadas/administrativas nem uso de credenciais internas do gateway.

## Requisitos e instalação

- Node.js 20 ou superior.
- pnpm 12.12.1 para desenvolvimento.
- MCP TypeScript SDK v2 (`@modelcontextprotocol/server` e `@modelcontextprotocol/node`).
- SDK `@centralmacatuba/api` compatível com `^0.1.0`.

Após a publicação dos dois pacotes:

```bash
pnpm add @centralmacatuba/mcp
```

A instalação completa e a validação de integração dependem de `@centralmacatuba/api@^0.1.0` estar disponível no npm. Enquanto isso, a implementação pode ser desenvolvida em paralelo, mas não deve ser considerada pronta para release.

## Execução

STDIO (padrão para clientes MCP locais):

```bash
npx --yes --package @centralmacatuba/mcp centralmacatuba-mcp --transport stdio
```

Streamable HTTP:

```bash
MCP_HTTP_PORT=3000 MCP_ALLOWED_HOSTS=localhost,127.0.0.1 node dist/cli.js --transport http
```

Endpoint local: `http://localhost:3000/mcp`.

## Configuração

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `CM_API_BASE_URL` | `https://publica.api.centralmacatuba.qzz.io` | URL base do gateway público |
| `CM_API_TIMEOUT_MS` | `20000` | Timeout das chamadas ao SDK |
| `PORT` | `3000` | Porta HTTP |
| `MCP_HTTP_PORT` | `3000` | Porta HTTP alternativa |
| `MCP_HTTP_HOST` | `0.0.0.0` | Interface de escuta |
| `MCP_ALLOWED_HOSTS` | localhost / loopback | Hosts HTTP permitidos, separados por vírgula |
| `MCP_ALLOWED_ORIGINS` | vazio | Origens browser explicitamente permitidas; vazio rejeita requisições que enviem Origin |

Em produção, configure `MCP_ALLOWED_HOSTS` com os hostnames exatos do serviço. O servidor usa somente as operações disponibilizadas pelo SDK público.

## Distribuição e MCP Registry

O executável principal instalado pelo pacote é `centralmacatuba-mcp`; `cm-mcp` é um alias para o mesmo comando. Ambos aceitam `--transport stdio` (padrão) e `--transport http`. O pacote local e o servidor remoto PHP são modalidades de distribuição do servidor Central Macatuba MCP e compartilham o identificador oficial `io.qzz.centralmacatuba/mcp`. O arquivo [`server.json`](./server.json) descreve a distribuição híbrida: instalação npm via STDIO e conexão remota Streamable HTTP em `https://mcp.centralmacatuba.qzz.io/mcp`. O pacote declara o mesmo identificador em `mcpName` para comprovar a propriedade do pacote npm no MCP Registry.

A publicação do registro é executada pelo workflow `Publish MCP Registry` após a publicação da versão no npm (ou manualmente por `workflow_dispatch`). Configure o secret `MCP_DNS_PRIVATE_KEY` com a chave privada Ed25519 em hexadecimal de 64 caracteres, correspondente ao TXT DNS já publicado para `centralmacatuba.qzz.io`, e a variável de repositório `MCP_REGISTRY_PUBLISH_ENABLED=true` para habilitar o disparo automático após um release npm. A chave privada nunca deve ser versionada. A publicação não expõe o código PHP privado. O workflow também pode ser executado manualmente informando uma versão que já exista no npm.

As duas implementações mantêm ciclos internos de desenvolvimento próprios; o número de versão do registro acompanha a versão npm publicada, enquanto a versão informada pelo servidor remoto pode evoluir independentemente. A auditoria inicial encontrou as mesmas 35 ferramentas nomeadas nas duas implementações, mas há diferenças de contrato que precisam continuar documentadas (por exemplo, `calendario.gerar`: PHP limita a JSON; TypeScript também oferece PDF e PNG). Antes de cada release, mantenha os contratos MCP e as ferramentas compatíveis.

Após a publicação no MCP Registry oficial, a descoberta por catálogos downstream, incluindo o GitHub MCP Registry, depende da sincronização e dos critérios próprios desses catálogos. A documentação do GitHub também orienta solicitar a inclusão pelo canal `partnerships@github.com`; a publicação no registro oficial, isoladamente, não deve ser tratada como confirmação de listagem no catálogo GitHub.

## APM e Agent Marketplace

O repositório inclui um manifesto APM e uma skill instalável em `.apm/skills/centralmacatuba-mcp/`. A integração declara duas conexões MCP:

- `centralmacatuba-mcp`: pacote TypeScript local via STDIO, iniciado pelo executável principal `centralmacatuba-mcp` (com alias `cm-mcp`) via `npx --package`, somente depois que `@centralmacatuba/api@0.1.0` e `@centralmacatuba/mcp@0.1.0` estiverem publicados e disponíveis no npm. Publique primeiro o SDK da API e depois o pacote MCP, pois o segundo depende do primeiro.
- `centralmacatuba-mcp-php`: implementação PHP de produção via Streamable HTTP em `https://mcp.centralmacatuba.qzz.io/mcp`.

Instale pelo catálogo `centralmacatuba/agent-marketplace` como `centralmacatuba-mcp`. As duas implementações têm ferramentas sobrepostas; escolha uma por operação para evitar chamadas duplicadas. A configuração APM não publica o pacote npm nem altera o endpoint de produção.

## Documentação

A documentação completa está em [docs.mcp.centralmacatuba.qzz.io](https://docs.mcp.centralmacatuba.qzz.io/), com guias de instalação, configuração, transportes, desenvolvimento, referência de ferramentas e MCP Apps. Para executar localmente: `pnpm docs:dev`; para validar e gerar o site: `pnpm docs:test` e `pnpm docs:build`.

## Ferramentas

As ferramentas iniciais são somente leitura e mapeiam para endpoints presentes na allowlist do SDK público. Consulte a [matriz de compatibilidade](docs/compatibilidade.md) para ver o que foi preservado, redesenhado ou excluído da implementação PHP anterior.

Os argumentos das ferramentas são recebidos no nível superior, preservando os contratos legados quando há equivalência. Os schemas acompanham o contrato público OpenAPI 1.1.2, incluindo paginação `page`/`limit`, o endpoint específico de pesquisa do catálogo de serviços e o cabeçalho HTTP de autorização SOS. Campos de texto são limitados a 2.048 caracteres e respostas MCP a 100.000 caracteres. O servidor não aceita caminhos arbitrários nem nomes de endpoint fornecidos pelo cliente.

Os cabeçalhos HTTP de paginação também são preservados em `structuredContent.pagination` por meio de `requestWithMetadata()` do SDK. O método `request()` mantém seu retorno original, apenas com os dados.

Consulte [configuração de clientes](docs/clientes.md) para exemplos de conexão via STDIO e Streamable HTTP.

## MCP Apps

As interfaces usam o SDK oficial `@modelcontextprotocol/ext-apps` e são associadas às ferramentas correspondentes: Tempo, Serviços, Mapa, Jornal, Informações, Cursos, SOS, Calendário, Novidades, Docs, Jogos e Streaming. Cada interface é empacotada em um HTML autocontido, sem depender de CDN em tempo de execução. Clientes compatíveis recebem uma experiência interativa; clientes sem suporte a Apps continuam recebendo conteúdo textual e `structuredContent` das ferramentas. A exceção são os formatos binários de `calendario.gerar`: PDF é retornado como conteúdo `resource` com `blob` em base64, e PNG como conteúdo `image` e também como `resource`; esses arquivos não são duplicados em texto nem em `structuredContent`, portanto clientes que dependem exclusivamente desses campos não receberão o arquivo.

## Transporte e migração

- STDIO: processo local para clientes MCP.
- Streamable HTTP: endpoint `/mcp`, em modo stateless nesta primeira implementação.
- A implementação MCP PHP e seu endpoint atual permanecem intactos durante o desenvolvimento deste pacote.
- Não altere o endpoint de produção antes de validar paridade, conformidade e segurança.

## Desenvolvimento

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm docs:test
pnpm docs:build
pnpm build
pnpm test:package
```

O projeto utiliza pnpm 12.12.1. Os quatro Apps de Serviços ficam em `apps/servicos/{cursos,docs,jogos,streaming}.html`, seguindo a mesma hierarquia de diretórios e URIs do catálogo do projeto. O lockfile será versionado após a dependência pública `@centralmacatuba/api@^0.1.0` estar disponível no npm; o workflow manual de sincronização verifica essa condição antes de gerar o arquivo. O build compila o servidor e empacota as doze interfaces em `dist/apps/`.

## Projeto e licença

A Central Macatuba é um projeto independente desenvolvido por **Desenvolvedor EE (Dev EE)**, sem relação ou vínculo institucional com a Prefeitura Municipal de Macatuba.

MIT. Consulte [LICENSE](LICENSE).

## Bundles APM

O workflow manual **Build and publish APM bundles** instala os recursos locais da skill, resolve as declarações MCP do manifesto para o formato Agent Plugin e gera dois formatos usando o APM CLI fixado em `0.39.4`. A configuração `.mcp.json` é a fonte explícita para o Claude plugin e deve permanecer alinhada aos dois servidores declarados em `apm.yml`.

- **Claude plugin** (`centralmacatuba-mcp-claude-plugin.zip`): inclui o manifesto do plugin, a configuração Claude Code mantida em `.mcp.json` e os recursos da skill.
- **Agent Plugin v1** (`centralmacatuba-mcp-agent-plugin.zip`): formato portátil para hosts compatíveis com Agent Plugins, com manifesto, configuração MCP resolvida pelo APM a partir de `apm.yml` e skill.

Os arquivos ZIP e `SHA256SUMS.txt` são anexados a uma GitHub Release identificada por versão do pacote e SHA do commit (`apm-bundle-v<versão>-<sha>`). Execute o workflow manualmente depois de selecionar a revisão que deseja distribuir.

Os bundles transportam configuração e recursos do plugin; **não incluem o runtime npm**. A instalação do servidor TypeScript continua dependendo da publicação independente de `@centralmacatuba/mcp` e de sua dependência `@centralmacatuba/api`. A geração dos bundles não publica nem altera versões no npm, não migra o endpoint PHP e não inclui credenciais.


### Releases integrados

O workflow oficial `Release` gera os dois bundles APM somente quando o Changesets confirma uma nova publicação npm. Os arquivos ZIP e `SHA256SUMS.txt` são anexados à mesma GitHub Release da versão (`v<versão>`); a release é criada como draft, recebe os artefatos validados e só então é publicada. Assim, não são criadas releases paralelas `apm-bundle-*`.

O workflow manual **Build and recover APM bundles** recebe uma versão já publicada, faz checkout da tag exata `v<versão>` e reconstrói os bundles para anexá-los à release correspondente. Ele serve para recuperação de falhas e republicação de assets. Releases imutáveis já publicadas não podem receber novos assets; nesses casos, a recuperação exige uma release substituta, não uma sobrescrita.
