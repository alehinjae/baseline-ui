# 0014 — screen-structures — Plan

## Abordagem

`Drawer` e `Popover` herdam foco, Esc e nome do Base UI. As outras oito são HTML
e tokens: não há comportamento a herdar (ADR 0007, item 1).

## Decisões menores

- **`font.heading`**: os títulos ganham um token próprio. Uma marca que só muda
  `font.sans` leva os títulos junto.
- **`Chip` é um botão inteiro.** Um X separado daria dois alvos pequenos lado a
  lado.
- **`Pagination` não desliga o botão do fim** com `disabled`: o foco se perderia
  bem quando a pessoa chega à última página. Usa `aria-disabled`.
- **`AppShell` aparece num quadro no site.** Uma página não pode ter dois
  `<main>`. O exemplo tem endereço próprio, em `/telas/`.

## Verificação

Testes de cada componente, `npm run build` e os testes de `site/`.

## Riscos / rollback

São peças novas. O pacote separado em arquivos (ADR 0023) é conferido por
`check-package`, que instala e importa tudo como um produto faria.
