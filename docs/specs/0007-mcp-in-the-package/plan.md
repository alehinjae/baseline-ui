# 0007 — mcp-in-the-package — Plan

## Abordagem

- `scripts/build-mcp.mjs`: embute o servidor com esbuild, no fim do `build`.
- `package.json`: SDK, zod e esbuild em `devDependencies`; guias em `files`.
- `mcp-server/`: sem `package.json` próprio; versão lida do pacote.
- `scripts/check-package.mjs`: substitui o smoke test antigo.
- CI: um job só, com `test:mcp` e `check-package`.

## Decisões

Servidor embutido, e não subpacote → ADR 0015.

## Riscos / rollback

O pacote passa de 44 kB para cerca de 240 kB compactados. O servidor não
entra no bundle dos produtos: só roda quando o agente o inicia.
