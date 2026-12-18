# 0015 — Servidor MCP embutido no pacote, num arquivo só

Status: proposto | Data: 2026-12-18 | Substitui: ADR 0012

## Contexto

O ADR 0012 pôs o servidor num subpacote, com dependências próprias, para
quem só usa os componentes não baixar o SDK do MCP. Ele supunha que a
instalação pelo GitHub trazia o repositório inteiro. Não traz: o npm aplica
o `files` do `package.json`, e `mcp-server/` ficava de fora. O servidor só
funcionava dentro deste repositório.

## Decisão

`scripts/build-mcp.mjs` junta o servidor e suas bibliotecas em `dist/mcp.js`
(cerca de 450 kB), com as licenças em `dist/mcp.LICENSES.txt`. O SDK e o zod
viram `devDependencies` da raiz, e `mcp-server/` deixa de ser um subpacote.

O objetivo do ADR 0012 continua valendo: o projeto que instala o baseline-ui
não recebe nenhuma dependência nova.

## Alternativas rejeitadas

- **Só incluir `mcp-server/` em `files`.** Exigiria um `npm install` dentro
  de `node_modules`, desfeito a cada reinstalação.
- **SDK em `dependencies`.** Cerca de 20 MB para todos, inclusive para quem
  não usa IA.
- **Pacote separado.** Sem registro npm, seria outro repositório, com uma
  versão que poderia divergir dos componentes instalados.

## Consequências

- O servidor sempre descreve a versão instalada, e informa qual é.
- Correção de segurança no SDK só chega com uma versão nova do baseline-ui.
- `npm run check-package` roda no CI para este erro não voltar: ele usa o
  pacote fora do repositório.
