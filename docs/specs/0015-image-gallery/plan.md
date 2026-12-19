# 0015 — image-gallery — Plan

## Abordagem

Quem rola é o navegador, com `scroll-snap` (ADR 0024). `ImageViewer` usa o motor do
`Dialog` para foco, Esc e nome, e o próprio `Carousel` para passar as imagens.

## Decisões menores

- **`ImageViewer` recebe uma lista, e não `children`.** As miniaturas e a imagem
  grande saem da mesma lista.
- **No fim, o botão some, mas continua no lugar.** Um clique a mais não pode cair no
  item de trás e abrir outra coisa.
- **`role="group"`, e não `region`.** Vinte carrosséis numa página seriam vinte
  regiões na lista do leitor de tela.

## Verificação

Testes de cada peça e `site/tests/carrossel.e2e.ts`, que mede a rolagem de verdade.

## Riscos / rollback

São peças novas: nada que existe muda.
