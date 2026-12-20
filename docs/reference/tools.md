# Referência de ferramentas

Esta página é gerada a partir das definições registradas em `src/tools.ts`. Não edite manualmente; altere a definição da ferramenta e execute `pnpm docs:generate`.

Total de ferramentas: **35**.

## ping

Verifica a disponibilidade do gateway público da Central Macatuba.

- **Rota pública:** `/`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {},
  "additionalProperties": false
}
```

## avisos.verificar

Consulta avisos ativos publicados pela Central Macatuba.

- **Rota pública:** `/api/avisos/verificar`
- **MCP App:** `ui://centralmacatuba/novidades`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {},
  "additionalProperties": false
}
```

## calendario.verificar

Consulta o calendário público. data, quando informada, deve usar AAAA-MM-DD.

- **Rota pública:** `/api/calendario/verificar`
- **MCP App:** `ui://centralmacatuba/calendario`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "data": {
      "type": "string",
      "maxLength": 2048,
      "pattern": "^\\d{4}-\\d{2}-\\d{2}$"
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## calendario.gerar

Gera o calendário no formato JSON, PDF ou PNG. O formato padrão é JSON; informe o ano quando desejar um calendário específico. Para PDF ou PNG, retorno=blob (padrão) devolve o arquivo incorporado e retorno=url devolve JSON com a URL pública padronizada do arquivo.

- **Rota pública:** `/api/calendario/gerar`
- **MCP App:** `ui://centralmacatuba/calendario`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "ano": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9999
    },
    "formato": {
      "type": "string",
      "enum": [
        "json",
        "pdf",
        "png"
      ]
    },
    "retorno": {
      "type": "string",
      "enum": [
        "blob",
        "url"
      ]
    }
  },
  "additionalProperties": false
}
```

## dominios.verificar

Consulta informações públicas de domínios disponibilizadas pela API.

- **Rota pública:** `/api/dominios/verificar`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {},
  "additionalProperties": false
}
```

## informacoes.listar

Lista as informações públicas cadastradas com paginação por page e limit.

- **Rota pública:** `/api/informacoes/verificar`
- **Parâmetros fixos:** `{"funcao":"tudo"}`
- **MCP App:** `ui://centralmacatuba/informacoes`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## informacoes.obter

Obtém uma informação pública por id ou nome; informe pelo menos um deles.

- **Rota pública:** `/api/informacoes/verificar`
- **Parâmetros fixos:** `{"funcao":"uma"}`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "id": {
      "type": "integer",
      "exclusiveMinimum": 0,
      "maximum": 9007199254740991
    },
    "nome": {
      "type": "string",
      "maxLength": 2048
    }
  },
  "additionalProperties": false
}
```

## informacoes.pesquisar

Pesquisa informações públicas por p opcional e filtro (nome, tipo, bairro ou zona).

- **Rota pública:** `/api/informacoes/pesquisar`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "p": {
      "type": "string",
      "maxLength": 2048
    },
    "filtro": {
      "type": "string",
      "enum": [
        "nome",
        "tipo",
        "bairro",
        "zona"
      ]
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## jornal.listar

Lista as notícias públicas do Jornal Macatuba com paginação por page e limit.

- **Rota pública:** `/api/jornal/verificar`
- **Parâmetros fixos:** `{"funcao":"todas"}`
- **MCP App:** `ui://centralmacatuba/jornal`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## jornal.obter

Obtém uma notícia pública pelo ID.

- **Rota pública:** `/api/jornal/verificar`
- **Parâmetros fixos:** `{"funcao":"uma"}`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "id": {
      "type": "integer",
      "exclusiveMinimum": 0,
      "maximum": 9007199254740991
    }
  },
  "required": [
    "id"
  ],
  "additionalProperties": false
}
```

## jornal.pesquisar

Pesquisa publicações no Jornal Macatuba. q é obrigatório; filtro restringe o campo pesquisado.

- **Rota pública:** `/api/jornal/pesquisar`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "q": {
      "type": "string",
      "minLength": 1,
      "maxLength": 2048
    },
    "filtro": {
      "type": "string",
      "enum": [
        "criador",
        "titulo",
        "subtitulo",
        "conteudo",
        "tudo"
      ]
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "required": [
    "q"
  ],
  "additionalProperties": false
}
```

## links.pesquisar

Pesquisa links públicos catalogados pela Central Macatuba pelo termo informado.

- **Rota pública:** `/api/links/pesquisar`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "termo": {
      "type": "string",
      "maxLength": 2048
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## links.verificar

Consulta links públicos ativos ou um link por ID conforme a função informada. Solicitações pendentes são privadas, para moderação, e não são expostas publicamente.

- **Rota pública:** `/api/links/verificar`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "funcao": {
      "type": "string",
      "enum": [
        "tudo",
        "uma"
      ]
    },
    "id": {
      "type": "integer",
      "exclusiveMinimum": 0,
      "maximum": 9007199254740991
    }
  },
  "additionalProperties": false
}
```

## mapa.listar

Lista pontos e locais do Mapa Macatuba; aceita filtros opcionais por tipo, criador e verificação.

- **Rota pública:** `/api/mapa/verificar`
- **MCP App:** `ui://centralmacatuba/mapa`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "tipo": {
      "type": "string",
      "maxLength": 2048
    },
    "criador": {
      "type": "string",
      "maxLength": 2048
    },
    "verificado": {
      "type": "string",
      "maxLength": 2048
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## mapa.filtrar

Filtra pontos do mapa por tipo, criador ou estado de verificação. Informe ao menos um filtro.

- **Rota pública:** `/api/mapa/verificar`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "tipo": {
      "type": "string",
      "maxLength": 2048
    },
    "criador": {
      "type": "string",
      "maxLength": 2048
    },
    "verificado": {
      "type": "string",
      "maxLength": 2048
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## mapa.pesquisar

Pesquisa locais no Mapa Macatuba por q opcional, filtro e limites geográficos; aceita page e limit.

- **Rota pública:** `/api/mapa/pesquisar`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "q": {
      "type": "string",
      "minLength": 1,
      "maxLength": 2048
    },
    "filtro": {
      "type": "string",
      "enum": [
        "nome",
        "tipo",
        "criador",
        "descricao",
        "tudo"
      ]
    },
    "min_lat": {
      "type": "number",
      "minimum": -90,
      "maximum": 90
    },
    "min_lng": {
      "type": "number",
      "minimum": -180,
      "maximum": 180
    },
    "max_lat": {
      "type": "number",
      "minimum": -90,
      "maximum": 90
    },
    "max_lng": {
      "type": "number",
      "minimum": -180,
      "maximum": 180
    },
    "zoom": {
      "type": "integer",
      "minimum": 0,
      "maximum": 22
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## novidades.pesquisar

Pesquisa novidades publicadas na Central Macatuba.

- **Rota pública:** `/api/novidades/pesquisar`
- **MCP App:** `ui://centralmacatuba/novidades`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "q": {
      "type": "string",
      "maxLength": 200
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## novidades.verificar

Consulta novidades por função e, opcionalmente, id.

- **Rota pública:** `/api/novidades/verificar`
- **MCP App:** `ui://centralmacatuba/novidades`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "funcao": {
      "type": "string",
      "enum": [
        "tudo",
        "uma"
      ]
    },
    "id": {
      "type": "integer",
      "exclusiveMinimum": 0,
      "maximum": 9007199254740991
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## paginas.pesquisar

Pesquisa páginas públicas catalogadas pela Central Macatuba.

- **Rota pública:** `/api/paginas/pesquisar`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "q": {
      "type": "string",
      "maxLength": 2048
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## paginas.verificar

Consulta uma página pública pelo ID explícito. O servidor MCP não herda o Host/path do cliente.

- **Rota pública:** `/api/paginas/verificar`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "id": {
      "type": "integer",
      "exclusiveMinimum": 0,
      "maximum": 9007199254740991
    }
  },
  "required": [
    "id"
  ],
  "additionalProperties": false
}
```

## redicionador.verificar

Verifica se o slug derivado do parâmetro url existe e se o domínio do cliente está autorizado.

- **Rota pública:** `/api/redicionador/verificar`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "url": {
      "type": "string",
      "minLength": 1,
      "maxLength": 2048
    }
  },
  "required": [
    "url"
  ],
  "additionalProperties": false
}
```

## servicos.listar

Lista o catálogo público Serviços Macatuba pelo endpoint de pesquisa paginada; q pode ser omitido para listar todos os serviços.

- **Rota pública:** `/api/servicos/pesquisar`
- **MCP App:** `ui://centralmacatuba/servicos`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## servicos.obter

Obtém um serviço por id ou nome; informe pelo menos um deles.

- **Rota pública:** `/api/servicos/verificar`
- **Parâmetros fixos:** `{"funcao":"uma"}`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "id": {
      "type": "integer",
      "exclusiveMinimum": 0,
      "maximum": 9007199254740991
    },
    "nome": {
      "type": "string",
      "maxLength": 2048
    }
  },
  "additionalProperties": false
}
```

## servicos.pesquisar

Pesquisa o catálogo público de serviços por q e campo; aceita paginação por page e limit.

- **Rota pública:** `/api/servicos/pesquisar`
- **MCP App:** `ui://centralmacatuba/servicos`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "q": {
      "type": "string",
      "maxLength": 200
    },
    "campo": {
      "type": "string",
      "enum": [
        "tudo",
        "nome",
        "titulo",
        "descricao_curta",
        "descricao_longa"
      ]
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## servicos_cursos.pesquisar

Pesquisa cursos por termo, categoria, nível e campo.

- **Rota pública:** `/api/servicos/cursos/pesquisar`
- **MCP App:** `ui://centralmacatuba/servicos/cursos`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "q": {
      "type": "string",
      "maxLength": 2048
    },
    "categoria": {
      "type": "string",
      "maxLength": 2048
    },
    "nivel": {
      "type": "string",
      "maxLength": 2048
    },
    "campo": {
      "type": "string",
      "enum": [
        "titulo",
        "descricao",
        "conteudo",
        "todos"
      ]
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## servicos_cursos.verificar

Consulta cursos por categoria ou slug.

- **Rota pública:** `/api/servicos/cursos/verificar`
- **MCP App:** `ui://centralmacatuba/servicos/cursos`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "categoria": {
      "type": "string",
      "maxLength": 2048
    },
    "slug": {
      "type": "string",
      "maxLength": 2048
    }
  },
  "additionalProperties": false
}
```

## servicos_docs.pesquisar

Pesquisa documentação por categoria, termo e campo.

- **Rota pública:** `/api/servicos/docs/pesquisar`
- **MCP App:** `ui://centralmacatuba/servicos/docs`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "categoria": {
      "type": "string",
      "maxLength": 2048
    },
    "q": {
      "type": "string",
      "maxLength": 2048
    },
    "campo": {
      "type": "string",
      "enum": [
        "nome",
        "descricao",
        "conteudo",
        "data_criacao",
        "data_atualizacao",
        "todos"
      ]
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## servicos_docs.verificar

Consulta uma documentação pelo slug, obrigatório.

- **Rota pública:** `/api/servicos/docs/verificar`
- **MCP App:** `ui://centralmacatuba/servicos/docs`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "slug": {
      "type": "string",
      "minLength": 1,
      "maxLength": 2048
    }
  },
  "required": [
    "slug"
  ],
  "additionalProperties": false
}
```

## servicos_jogos.pesquisar

Pesquisa jogos por termo e campo.

- **Rota pública:** `/api/servicos/jogos/pesquisar`
- **MCP App:** `ui://centralmacatuba/servicos/jogos`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "q": {
      "type": "string",
      "maxLength": 2048
    },
    "campo": {
      "type": "string",
      "enum": [
        "tudo",
        "titulo",
        "slug",
        "descricao_curta",
        "descricao_longa"
      ]
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

## servicos_jogos.verificar

Consulta jogos por id, nome ou slug.

- **Rota pública:** `/api/servicos/jogos/verificar`
- **MCP App:** `ui://centralmacatuba/servicos/jogos`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "id": {
      "type": "integer",
      "exclusiveMinimum": 0,
      "maximum": 9007199254740991
    },
    "nome": {
      "type": "string",
      "maxLength": 2048
    },
    "slug": {
      "type": "string",
      "maxLength": 2048
    }
  },
  "additionalProperties": false
}
```

## servicos_streaming.pesquisar

Pesquisa streaming. tipo é obrigatório e aceita radio, tv, vod, camera ou podcast.

- **Rota pública:** `/api/servicos/streaming/pesquisar`
- **MCP App:** `ui://centralmacatuba/servicos/streaming`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "tipo": {
      "type": "string",
      "enum": [
        "radio",
        "tv",
        "vod",
        "camera",
        "podcast"
      ]
    },
    "p": {
      "type": "string",
      "maxLength": 2048
    },
    "filtro": {
      "type": "string",
      "enum": [
        "nome",
        "descricao_curta",
        "descricao_longa",
        "tipo",
        "categoria",
        "qualidade",
        "classificacao",
        "tipo_stream",
        "tudo"
      ]
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "required": [
    "tipo"
  ],
  "additionalProperties": false
}
```

## servicos_streaming.verificar

Consulta streaming. tipo é obrigatório e aceita radio, tv, vod, camera ou podcast.

- **Rota pública:** `/api/servicos/streaming/verificar`
- **MCP App:** `ui://centralmacatuba/servicos/streaming`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "tipo": {
      "type": "string",
      "enum": [
        "radio",
        "tv",
        "vod",
        "camera",
        "podcast"
      ]
    },
    "funcao": {
      "type": "string",
      "enum": [
        "tudo",
        "uma"
      ]
    },
    "id": {
      "type": "integer",
      "exclusiveMinimum": 0,
      "maximum": 9007199254740991
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "required": [
    "tipo"
  ],
  "additionalProperties": false
}
```

## servicos_streaming.live_verificar

Consulta o estado público do serviço de streaming ao vivo.

- **Rota pública:** `/api/servicos/streaming/live/verificar`
- **MCP App:** `ui://centralmacatuba/servicos/streaming`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "funcao": {
      "default": "tudo",
      "type": "string",
      "maxLength": 2048
    }
  },
  "required": [
    "funcao"
  ],
  "additionalProperties": false
}
```

## sos.listar

Lista alertas públicos. Defina notificacaoAceita=true somente quando o usuário já tiver concedido a permissão; isso envia X-CM-SOS-PERMISSION: granted. O MCP não solicita permissão nem usa cookies.

- **Rota pública:** `/api/sos/listar_alertas`
- **MCP App:** `ui://centralmacatuba/sos`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    },
    "notificacaoAceita": {
      "type": "boolean"
    }
  },
  "additionalProperties": false
}
```

## tempo.listar

Consulta informações meteorológicas. source, start e end são parâmetros opcionais aceitos pelo serviço.

- **Rota pública:** `/api/tempo/verificar`
- **MCP App:** `ui://centralmacatuba/tempo`

### Schema de entrada

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "source": {
      "type": "string",
      "maxLength": 50
    },
    "start": {
      "type": "string",
      "maxLength": 2048,
      "pattern": "^\\d{4}-\\d{2}-\\d{2}(?: \\d{2}:\\d{2}:\\d{2})?$"
    },
    "end": {
      "type": "string",
      "maxLength": 2048,
      "pattern": "^\\d{4}-\\d{2}-\\d{2}(?: \\d{2}:\\d{2}:\\d{2})?$"
    },
    "page": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "limit": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "additionalProperties": false
}
```

