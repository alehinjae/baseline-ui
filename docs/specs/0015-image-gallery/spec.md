# 0015 — image-gallery

Status: active
Owner: alehinjae
Related: ADR 0021, ADR 0024, Spec 0014

## Problema

Uma fileira de fotos que só anda pela barra de rolagem não mostra que há mais, e é
difícil de usar com o mouse. E uma foto cortada num cartão não tem como ser vista
inteira. Cada produto resolvia isso com uma biblioteca própria, com outro foco,
outras cores e outros botões.

## Objetivos

- `Carousel`: um item por vez ou uma faixa, com botões, dedo e teclado.
- `ImageViewer`: a imagem grande por cima da página, com botões e miniaturas.
- Nenhuma imagem é baixada antes de estar para aparecer.

## Não-objetivos

- Passar sozinho de tempos em tempos: tira a leitura da mão da pessoa (WCAG 2.2.2).
- Voltar ao começo depois do último: a contagem deixaria de dizer onde acaba.
- Botões de aumentar: quase sempre a imagem aberta já está perto do tamanho do
  arquivo. No celular, o gesto de pinça do navegador funciona.

## Critério de aceite

- Botões, dedo e setas chegam ao último item, e a contagem bate com o que se vê.
- Com `lazy`, uma lista de carrosséis parada baixa uma imagem por carrossel.
- `site/tests/` passa para as duas peças, nas duas marcas.
