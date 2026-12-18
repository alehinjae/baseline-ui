# 0006 — usage-rules-and-examples — Plan

## Abordagem

- `baseline.manifest.json`: `usage` por componente, `props.*.guide` e
  `notAvailable`.
- `examples/<Componente>/<caso>.tsx`: um arquivo por caso, com
  `export default`, importando de `'baseline-ui'` como um consumidor.
  `tsconfig.json` (`paths`) e `vitest.config.ts` (`alias`) apontam esse
  nome para `src/index.ts`.
- `scripts/check-manifest.mjs`: quarta checagem, sobre `usage`.
- `scripts/generate-docs.mjs`: regras e código antes do contrato técnico.
- `mcp-server/`: `get_component` junta o código; erro de nome inexistente
  sugere a alternativa de `notAvailable`.
- `package.json` → `files`: inclui `examples`, porque o manifest publicado
  cita esses caminhos.

## Decisões

Exemplos como arquivos, e não como texto no manifest → ADR 0013.

## Verificação

`npm run build`, `npm run typecheck`, `npm run test`, `npm run lint`,
`npm run format:check`, e `npm test` + `npm run smoke` em `mcp-server/`.

## Riscos / rollback

Só acrescenta campos ao manifest; nenhum campo existente mudou. Regra
escrita à mão pode envelhecer: as de teclado e validação têm teste, as de
redação dependem de revisão.
