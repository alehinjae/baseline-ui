# 0023 — chat — Plan

## Abordagem

Refeito a partir do teste, em `src/components/Chat/`:

- `view.ts` compara a lista nova com a que está na tela e decide o que entra, sai ou só muda.
  Não toca na página, e tem testes próprios.
- `liquid.ts` calcula o contorno, e `spring.ts`, a mola. São os do teste, só com a curva e as
  medidas escolhidas.
- `Group.tsx` desenha as mensagens seguidas da mesma pessoa; `Chat.tsx` cuida da rolagem, do
  campo e dos avisos.

## Decisões

- Um componente só, que recebe a lista; canto `lg`, curva contínua e mola interna → ADR 0036.

## Decisões menores

- **Mais de três mensagens de uma vez entram paradas.** É histórico chegando, e não conversa.
- **Perto do fim, a conversa acompanha; longe dele, não.** O limite é 48px.
- **O contorno do campo usa `border-strong`**, com 3:1 contra o fundo.
- **O canto é lido do balão já desenhado**, e medido de novo quando a marca muda.
- **Cada balão tem fundo próprio até o contorno existir**: no servidor não há o que medir.

## Verificação

Testes do componente e da comparação de listas, testes no navegador (contorno, rolagem,
menos movimento, sem JavaScript) e os que passam por todo componente.

## Riscos / rollback

- O desenho do contorno custa caro numa conversa muito longa. Só os grupos que mudam são
  desenhados de novo, e dentro deles, só as linhas que se mexem. Medido com mil
  mensagens num computador: abre em 0,6 s, e enviar leva 8 ms, sem perder quadros.
- iPhone, Safari e leitor de tela ficam para o dono conferir.
- É uma peça nova, sem token novo: nada que existe muda.
