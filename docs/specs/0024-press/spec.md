# 0024 — press

Status: active
Owner: alehinjae
Related: ADR 0037, ADR 0017

## Problema

Ao ser apertado, o botão encolhe para 97% do tamanho, e o navegador desenha a letra de novo
nesse tamanho. Ela muda de forma no meio do clique e parece tremer. E, por ser porcentagem,
um botão da largura da tela encolhe muito mais que um pequeno.

O dono comparou seis jeitos de responder ao clique num protótipo e escolheu o que trata a peça
como uma foto.

## Objetivos

- `Button`, `ButtonLink`, `Tabs` e a caixa do `Checkbox` encolhem sem redesenhar a letra.
- O recuo é medido em pixels, parecido em qualquer tamanho de peça.
- A regra fica num lugar só.

## Não-objetivos

- Mudar as peças que respondem com cor, como `Chip`, `Select` e `ToggleGroup`.
- Deixar cada marca escolher o próprio clique.

## Critério de aceite

- A altura encolhe até 2px, e a largura, até 6px, num botão pequeno e num da largura da tela.
- Durante o clique, a letra é a mesma imagem de antes, em zoom de 100% a 200%.
- Depois do clique, a peça é idêntica, pixel a pixel, à de antes.
- Os eventos e o estilo que o produto passa continuam valendo.
- Com menos movimento, a peça muda na hora, sem transição.

## Por que essa ordem

Escolhido em 2026-12-24 e ainda fora do pacote: os produtos seguem com o clique antigo.
