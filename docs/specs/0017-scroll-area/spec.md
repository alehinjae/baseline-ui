# 0017 — scroll-area

Status: active
Owner: alehinjae
Related: ADR 0026, ADR 0029, Spec 0011

## Problema

A barra de rolagem do sistema ocupa espaço só quando aparece: uma lista que cresce
estreita de repente, e o texto pula. Cada sistema desenha uma barra diferente, e
nenhuma segue as cores da marca. O Laboratório testou três saídas, e a barra que
flutua sobre o conteúdo foi aprovada, junto com o aviso de quando a lista começa a
rolar.

Os testes de canto do Laboratório também usavam 4, 12 e 16 px. Só o 16 existe no
design system: uma marca que muda os cantos não chegava até eles.

## Objetivos

- `ScrollArea`: a área rola com o navegador, e a barra flutua por cima, sem tomar
  largura. Ela aparece ao passar o mouse, ao rolar e pelo teclado.
- Quando o conteúdo passa a não caber, a barra avisa uma vez: entra rápido, fica
  1,5 s e sai devagar. Não avisa ao abrir a página nem a cada linha nova.
- Tokens novos: largura da barra e do polegar, e a duração da saída lenta.
- O Laboratório usa só os cantos do design system (`sm`, `md`, `lg`), lidos da
  marca, e a `ScrollArea` do pacote.

## Não-objetivos

- Rolagem para o lado: o `Carousel` já resolve faixas (ADR 0024).
- Polegar que o dedo arrasta: no toque, a pessoa rola o próprio conteúdo, e a
  barra só mostra onde está.
- Levar o chat líquido para o pacote: continua em teste no Laboratório.

## Critério de aceite

- A largura do conteúdo é a mesma com e sem rolagem (`site/tests/`).
- O aviso aparece quando a lista passa a rolar, some depois, e não aparece ao abrir.
- Com o teclado, a área recebe foco e rola pelas setas, e a barra aparece.
- O polegar tem contraste de 3:1 ou mais nas duas marcas e nos dois temas.
- As 6 entregas do `AGENTS.md`, e `check-css` sem valor solto.
- Os cantos do Laboratório mudam junto com a marca Feira.

## Por que essa ordem

Depende dos tokens de movimento e tamanho (Spec 0011). Vem depois da 0016 para já
nascer com os textos no catálogo.
