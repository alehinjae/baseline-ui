# 0022 — Estruturas reagem à largura que recebem

Status: aceito | Data: 2026-12-18 | Revisa o item 4 do ADR 0007

## Contexto

O ADR 0007 deixou a responsividade por conta do produto. Isso vale para uma
grade de cartões, em que o número de colunas depende do conteúdo. Não vale para
um painel ao lado de uma lista: todo produto escrevia a mesma regra, cada um com
uma largura diferente.

## Decisão

Uma estrutura pode mudar de forma sozinha, com três limites:

- reage à largura que **recebeu** (`@container`), e não à da tela: dentro de uma
  coluna estreita, ela se comporta como num celular;
- só troca de forma numa largura de `breakpoint.*`;
- quem usa escolhe o ponto e o que acontece sem espaço (`splitAt` e `narrow`).

`Grid` e `Stack` continuam como estão: quantas colunas é decisão do produto.

## Alternativas rejeitadas

- **Reagir à tela (`@media`).** A mesma estrutura dentro de uma gaveta abriria
  duas colunas em 400px.
- **Medir com JavaScript.** A página pularia depois de carregar.

## Consequências

- Quem mede a própria largura não pode ter largura definida pelo conteúdo: a
  estrutura ocupa sempre o espaço todo do pai.
- Com `narrow="hide"`, o painel sai da página. Quem usa precisa oferecer outro
  caminho, e a regra está no manifest.
