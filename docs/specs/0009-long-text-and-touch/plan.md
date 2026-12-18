# 0009 — long-text-and-touch — Plan

## Abordagem

1. Casos em `src/components/<Nome>/<Nome>.stress.tsx`, com os textos de
   `src/test/long-content.ts`.
2. Página `site/tests/casos/pagina.astro`, incluída por `astro.config.mjs` só
   em `astro dev` ou com `CASOS=1`.
3. `site/tests/resistencia.e2e.ts` mede a posição de cada texto e de cada peça
   `bl-*` contra a tela e contra o espaço interno dos componentes em volta.
4. Correções no CSS de cada componente e em `src/long-text.css`.
5. Sexta checagem em `scripts/check-manifest.mjs`.

## Decisões

→ ADR 0017

## Verificação

`npm run check-manifest` no build e `npm run test` em `site/`, os dois no CI.

## Riscos / rollback

`Tabs.List` e `Badge` mudam de tamanho quando falta espaço. Produtos com Tailwind
já usam `border-box`, e as regras globais usam `:where()`: o estilo do produto
vence. Para voltar atrás, basta fixar a versão anterior do pacote.
