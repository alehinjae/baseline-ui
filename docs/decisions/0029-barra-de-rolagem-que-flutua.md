# 0029 — Barra de rolagem que flutua

Status: aceito | Data: 2026-12-20

## Contexto

Na maioria dos sistemas, a barra de rolagem toma largura da área quando aparece. Uma
lista que cresce até rolar fica mais estreita de repente, e o texto pula de linha. Cada
sistema desenha uma barra diferente, que não segue a marca. O Laboratório comparou três
saídas na mesma lista: a barra do sistema, o espaço reservado e a barra que flutua.

## Decisão

`ScrollArea` usa a rolagem do navegador e põe a barra por cima do conteúdo, com os tokens
do baseline-ui.

- Ela aparece com o mouse, ao rolar e pelo teclado; fora disso, some devagar
  (`duration.slower`).
- Quando o conteúdo passa a não caber, ela aparece por 1,5 s: a pessoa sabe que agora há
  mais. Não aparece ao abrir a tela nem a cada item novo.
- As bordas esmaecem onde há mais conteúdo.
- No toque, a barra só mostra a posição: o dedo rola o conteúdo.

## Alternativas rejeitadas

- **Espaço reservado (`scrollbar-gutter`).** O texto não pula, mas a área perde a largura
  da barra o tempo todo, mesmo sem rolar.
- **Barra do sistema com cor (`scrollbar-color`).** Continua tomando largura, e o desenho
  muda de sistema para sistema.

## Consequências

- A barra é desenhada pelo baseline-ui, e precisa manter 3:1 de contraste nas marcas.
- Rolagem para o lado fica com o `Carousel`.
