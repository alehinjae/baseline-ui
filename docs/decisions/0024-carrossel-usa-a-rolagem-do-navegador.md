# 0024 — O carrossel usa a rolagem do navegador

Status: aceito | Data: 2026-12-18

## Contexto

O Base UI não tem carrossel. As opções eram trazer uma biblioteca ou usar a rolagem
que o navegador já tem, com `scroll-snap`.

## Decisão

A área dos itens é uma caixa que rola de lado, com `scroll-snap`. Os botões e o
teclado só pedem uma posição. O JavaScript lê onde a rolagem parou e diz qual item
está à vista.

## Alternativas rejeitadas

- **Uma biblioteca de carrossel.** Refaz o gesto do dedo em JavaScript, traz mais uma
  dependência e ainda deixa foco e nomes por nossa conta.
- **Mover os itens com `transform`.** O dedo, a roda do mouse e a direção do texto
  teriam de ser escritos e testados por nós.

## Consequências

- O gesto é o do aparelho, com a mesma inércia do resto da página.
- Com `prefers-reduced-motion`, o item troca sem deslizar, pela mesma regra de CSS que
  já vale para tudo.
- O jsdom não mede rolagem: a posição é conferida em navegador de verdade.
- Arrastar com o mouse não passa os itens. Para isso há os botões.
