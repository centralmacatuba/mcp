# Instalação

## Requisitos

- Node.js 20 ou superior.
- Um cliente compatível com Model Context Protocol.
- Acesso à versão compatível de `@centralmacatuba/api`, conforme declarada em `package.json`.

## Instalação do pacote publicado

A dependência `@centralmacatuba/api@0.1.1` já está publicada no npm. Depois que `@centralmacatuba/mcp@0.1.0` for publicado:

```bash
pnpm add @centralmacatuba/mcp@0.1.0
```

O pacote fornece executáveis e módulos para os transportes STDIO e Streamable HTTP. O uso de outro gerenciador pelo consumidor também é possível, mas o desenvolvimento deste repositório é padronizado em pnpm 12.12.1.

## Desenvolvimento a partir do código-fonte

```bash
git clone https://github.com/centralmacatuba/mcp.git
cd mcp
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm build
```

O `pnpm-lock.yaml` versionado resolve `@centralmacatuba/api@0.1.1` diretamente do npm; não é necessário compilar nem ligar o SDK localmente.
