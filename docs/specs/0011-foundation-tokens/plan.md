# 0011 — foundation-tokens — Plan

## Abordagem

1. Grupos novos em `tokens/primitives.json`.
2. No toque, `size.control-sm` e `size.control-md` viram `size.control-touch` em
   `src/tokens.css`. Componente novo que use esses tokens já nasce com 44px.
3. Com menos movimento, `duration.fast`, `base` e `slow` são zeradas no mesmo
   lugar, e valem também para o CSS do produto.
4. `scripts/css-rules.mjs` diz o que é valor solto e lista as exceções com o motivo.

## Decisões

`breakpoint.*` não vira variável CSS, porque `@media` não aceita `var()`. O
`check-css` garante que só essas larguras aparecem nos componentes.

O botão pequeno também tem 44px no toque, em vez de uma área invisível maior que
ele: áreas invisíveis de botões vizinhos se sobreporiam.

## Verificação

`npm run check-css` no build, `npm run test:scripts` e os testes de `site/`.

## Riscos / rollback

Telas com muitos botões pequenos ficam mais altas no celular.
