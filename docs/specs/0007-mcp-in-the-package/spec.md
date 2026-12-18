# 0007 — mcp-in-the-package

Status: active
Owner: alehinjae
Related: ADR 0015 (substitui o 0012), spec 0005, spec 0006

## Problema

As regras de uso e os exemplos da spec 0006 só chegavam à IA dentro deste
repositório. No projeto que instala o baseline-ui, o servidor MCP, o
`AGENTS.md` e o `llms.txt` não existiam, embora o README do servidor
ensinasse um caminho dentro de `node_modules`.

## Objetivos

- Servidor MCP pronto em `dist/mcp.js`, sem dependência nova para o projeto.
- `AGENTS.md`, `llms.txt` e `docs/` no pacote, sem link quebrado.
- O servidor informa a versão instalada e orienta o agente ao conectar.
- Uma checagem que use o pacote fora do repositório.

## Não-objetivos

- Não altera os produtos: conectar o MCP em cada um é feito lá.
- Não acrescenta tools, nem cria lint, skill ou testes com IA.

## Critério de aceite

- [x] Instalado pelo Git num projeto vazio, com npm e com pnpm, o servidor
      responde e o SDK do MCP não aparece em `node_modules`.
- [x] `check-package` falha se `examples/` ou `docs/` saírem do pacote.
- [x] CI verde num PR real.
- [ ] Um produto real conectado e usando as regras.
