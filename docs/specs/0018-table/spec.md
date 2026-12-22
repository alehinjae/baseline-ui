# 0018 — table

Status: active
Owner: alehinjae
Related: ADR 0030, ADR 0031, ADR 0022, Spec 0014

## Problema

O pacote não tem tabela. O manifest manda usar `<table>` com os tokens, e cada produto
refaz as mesmas partes difíceis: a linha que se clica inteira e não funciona no
teclado, a tabela que passa da tela no celular, o cabeçalho que some ao descer a
página, a espera que faz tudo pular quando os dados chegam.

## Objetivos

- `Table`, sobre os elementos nativos de tabela, com nome obrigatório.
- Linha clicável: o clique vale em qualquer parte dela, e o teclado e o leitor de tela
  usam um botão de verdade no título da linha. ↑ e ↓ vão de um botão a outro.
- Linha selecionada marcada por mais do que a cor.
- Com pouco espaço, as linhas podem virar cartões, sem deixar de ser tabela para o
  leitor de tela.
- Sem cartões, a tabela larga rola dentro da própria caixa, também pelo teclado.
- Cabeçalho que fica à vista ao descer a página.
- Linhas de espera com a altura das de verdade, e um lugar para o `EmptyState`.
- Grupos de linhas, cada um com seu título.
- Uma densidade menor, para muitas linhas.

## Não-objetivos

- Ordenar, paginar, buscar dados, escolher várias linhas ou desenhar só as que estão à
  vista. São decisões do produto, ou pedem uma peça de grade (`role="grid"`).
- Primeira coluna fixa e linha de total: nenhum caso pediu ainda.

## Critério de aceite

- As 6 entregas do `AGENTS.md`, com `check-css` sem valor solto.
- A ação da linha acontece uma vez só, pelo clique, pelo Enter e pelo Espaço; não
  acontece num controle de dentro nem ao selecionar texto.
- No navegador (`site/tests/tabela.e2e.ts`): cabeçalho preso, rolagem pelo teclado,
  papéis de tabela em cartões, anel de foco na linha toda, cores forçadas e a mesma
  altura antes e depois da espera.
- Nada passa da tela a 320px, nas duas marcas.

## Por que essa ordem

Usa o `Skeleton` e o `EmptyState` da Spec 0014, e o idioma dos textos prontos da 0016.
