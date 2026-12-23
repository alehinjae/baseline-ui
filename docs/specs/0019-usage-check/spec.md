# 0019 — usage-check

Status: active
Owner: alehinjae
Related: ADR 0032

## Problema

O pacote verifica a si mesmo, mas não o produto que o usa. Um produto refez à mão
botão, tabela, aviso e quadro que já existiam, e copiou um detalhe da `Table` para
outra peça. Como tudo usava `var(--bl-*)`, nenhuma conferência reclamou.

## Objetivos

- Comando no pacote que reprova peça e visual inventados, em JS, TS e CSS.
- A mensagem diz o arquivo, a linha e o que usar no lugar.
- Um produto antigo consegue ligar a conferência hoje, sem refazer tudo antes.
- Exceção nova fica visível e tem motivo escrito.

## Não-objetivos

- Classes utilitárias do Tailwind, Sass, Vue e Svelte.
- Corrigir o código sozinho.
- Julgar se a tela ficou boa.

## Critério de aceite

- Cada regra tem teste do que reprova e do que deixa passar
  (`scripts/usage-rules.test.mjs`).
- A lista não cresce por comando nenhum (`scripts/check-cli.test.mjs`).
- O comando roda a partir do pacote, sem `node_modules` (`npm run check-package`).
- Rodado num produto de verdade, acha as peças que deram origem à spec.

## Por que essa ordem

Precisa dos componentes que já existem para apontar o que usar no lugar. Vem antes de
mais componentes: a lista de pendências de cada produto mostra quais fazem falta.
