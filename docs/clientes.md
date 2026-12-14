# Configuração de clientes MCP

## STDIO

Depois que `@centralmacatuba/mcp@0.1.0` estiver publicado no npm (o SDK `@centralmacatuba/api@0.1.0` já está), adicione a configuração equivalente ao cliente MCP utilizado:

```json
{
  "mcpServers": {
    "centralmacatuba": {
      "command": "npx",
      "args": ["--yes", "--package", "@centralmacatuba/mcp", "centralmacatuba-mcp", "--transport", "stdio"]
    }
  }
}
```

O executável principal é `centralmacatuba-mcp`; `cm-mcp` é um alias equivalente. A seleção explícita do executável com `npx --package` evita ambiguidade entre os dois binários publicados.

O processo usa o gateway público padrão. Não são necessárias chaves privadas ou credenciais internas.

### Execução a partir do clone

Enquanto o pacote ainda não estiver publicado, depois de instalar as dependências e compilar o repositório:

```json
{
  "mcpServers": {
    "centralmacatuba": {
      "command": "node",
      "args": ["/caminho/absoluto/para/mcp/dist/cli.js", "--transport", "stdio"]
    }
  }
}
```

## Streamable HTTP local

Para testar o transporte HTTP:

```bash
PORT=3000 MCP_ALLOWED_HOSTS=localhost,127.0.0.1 node dist/cli.js --transport http
```

Configure o cliente para conectar em `http://localhost:3000/mcp`.

O endpoint HTTP hospedado ainda não foi migrado. O servidor PHP atual continua sendo o endpoint de produção. Não configure clientes para um endpoint público novo antes de concluir a validação de paridade e o plano de migração.
