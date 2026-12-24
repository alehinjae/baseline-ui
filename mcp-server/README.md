# Servidor MCP do baseline-ui

Dá a um agente de IA as regras de uso, os exemplos, os tokens e as garantias
de acessibilidade do baseline-ui, na versão instalada no projeto. Vem pronto
no pacote, em `dist/mcp.js`: não há nada a mais para instalar e ele não
acessa a rede ([ADR 0015](../docs/decisions/0015-mcp-embutido-no-pacote.md)).

## Conectar num projeto

O comando `npx baseline-init --write` faz isto e liga a conferência da tela
([como](../docs/setup.md)). À mão:

1. Instale ou atualize o baseline-ui.
2. Crie ou complete o `.mcp.json` na raiz do projeto:

   ```json
   {
     "mcpServers": {
       "baseline-ui": {
         "command": "node",
         "args": ["node_modules/baseline-ui/dist/mcp.js"]
       }
     }
   }
   ```

3. Reabra o agente e aprove o servidor, se ele perguntar.
4. No `AGENTS.md` ou `CLAUDE.md` do projeto, acrescente:

   ```md
   Antes de criar ou mudar interface, consulte o MCP `baseline-ui`:
   `list_components` e depois `get_component` para cada componente usado.
   ```

Outros clientes MCP usam o mesmo comando, na configuração de cada um.

**Com pnpm**, o pacote pronto da versão não precisa de nada. A instalação pelo
código do GitHub precisa de permissão para montar o
pacote. No `package.json` do projeto:
`"pnpm": { "onlyBuiltDependencies": ["baseline-ui"] }`.

**Com uma cópia do pacote dentro do projeto**, copie tudo o que
`npm pack` gera, e não só `dist/`: o servidor lê o manifest, os exemplos, os
tokens e `docs/guarantees.json`.

## Tools

- `list_components`: o que existe e para que serve.
- `get_component(name)`: quando usar, regras, teclado, exemplos com código e
  contrato técnico. Para nomes que não existem, como `Modal`, diz o que usar.
- `get_tokens()`: tokens primitivos e semânticos, nos modos claro e escuro.
- `get_guarantees(component?)`: garantias de acessibilidade verificadas, com
  o ADR ou script que comprova cada uma.

## Desenvolver

No repositório, o `.mcp.json` aponta para `mcp-server/index.mjs`, o código
antes de ser embutido. `npm run build` gera `dist/mcp.js`.

```bash
npm run test:mcp       # cada tool, contra os dados reais
npm run check-package  # empacota e conversa com o servidor fora do repositório
```
