# 0013 — form-components

Status: active
Owner: alehinjae
Related: ADR 0021, Spec 0009, Spec 0011

## Problema

Faltavam as peças básicas de escolha. Um produto que precisava de um seletor ou
de uma caixa de marcar fazia a própria versão, sem as garantias de teclado,
toque e contraste do resto.

## Objetivos

- `Select`, `Combobox`, `ToggleGroup`, `NumberField` e `Checkbox`, com as seis
  entregas de sempre e nas duas marcas.
- Nenhuma peça nova obriga quem usa a montar mais de quatro partes.
- O nome do campo vem sempre de um rótulo visível, e o axe confere.

## Não-objetivos

- Seleção múltipla com etiquetas dentro do campo, grupos de opções e lista
  virtualizada: esperam um produto precisar.
- `Radio`: `ToggleGroup` e `Select` cobrem os casos atuais.

## Critério de aceite

- `site/tests/` passa para as cinco, a 320px, no toque, no claro e no escuro, na
  marca padrão e na fictícia.
- Cada regra de teclado do manifest foi conferida no componente.

## Por que essa ordem

Depois da 0011: as alturas e as camadas que elas usam nasceram lá.
