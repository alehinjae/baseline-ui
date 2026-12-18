# 0019 — Estilos em camadas CSS

Status: aceito | Data: 2026-12-18

## Contexto

O CSS dos componentes competia com o do produto por especificidade. Para mudar
uma variável, um produto precisava de seletores artificiais, como
`html:root:not(...)`, e o resultado dependia da ordem dos imports.

## Decisão

Todo o CSS fica em `@layer baseline.*`, nesta ordem: `tokens`, `theme`, `base`,
`components`. Cada folha gerada começa declarando essa ordem, então o CSS da
marca pode ser importado antes ou depois.

Duas garantias usam `!important` na camada `tokens`: altura de 44px no toque e
durações zeradas com menos movimento. Entre camadas, o `!important` da
**anterior** vence, então nem o arquivo de marca as desfaz.

## Alternativas rejeitadas

- **Só `:where()`**, com especificidade zero. Uma regra de tag do produto
  venceria do mesmo jeito, e a ordem dos imports continuaria importando.
- **Ficar como estava.** Cada produto novo repetiria a disputa.

## Consequências

- CSS do produto fora de camada sempre vence, com qualquer seletor.
- O custo: regras de tag soltas, como `a { color: inherit }`, passam a vencer os
  componentes. Aconteceu no próprio site. Elas devem ir para uma camada anterior;
  [docs/themes.md](../themes.md) mostra como, inclusive com Tailwind.
- Exige navegador de 2022 em diante (Safari 15.4, Chrome 99, Firefox 97).
