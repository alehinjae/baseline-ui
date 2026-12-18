# 0010 — brand-themes — Plan

## Abordagem

1. `scripts/tokens.mjs`: leitura, validação e CSS, comuns ao baseline-ui e às marcas.
2. `scripts/theme.mjs` confere e compila uma marca; `theme-cli.mjs` é o comando,
   embutido em `dist/theme.js`.
3. `examples/theme/feira.theme.json`: a marca fictícia, que também é o modelo.
4. Camadas em `src/styles.css` e nas folhas geradas.
5. `tokens/deprecated.json`: nomes antigos apontando para os novos.
6. Site: botão de marca no topo, e Fundamentos com os valores de cada uma.

## Decisões

→ ADR 0018 e ADR 0019

## Verificação

`npm run test:scripts`, `npm run check-package` e os testes de `site/`, no CI.

## Riscos / rollback

Regras de tag fora de camada, num produto, passam a vencer os componentes. O
changelog avisa, e `docs/themes.md` mostra a correção. Para voltar atrás, basta
fixar a versão anterior.
