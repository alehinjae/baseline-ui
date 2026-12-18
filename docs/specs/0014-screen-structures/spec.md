# 0014 — screen-structures

Status: active
Owner: alehinjae
Related: ADR 0021, ADR 0022, ADR 0023, Spec 0013

## Problema

Com as peças de formulário prontas, ainda faltava o que junta tudo numa tela:
moldura, título, painel lateral, gaveta, paginação, espera e lista vazia. Cada
produto montava a própria versão, e repetia os mesmos erros de foco e de espaço.

## Objetivos

- Seis peças: `Drawer`, `Popover`, `Chip`, `Skeleton`, `Pagination` e
  `EmptyState`.
- Quatro estruturas: `AppShell`, `PageHeader`, `Section` e `PanelLayout`.
- Todas com as seis entregas de sempre, nas duas marcas.
- Um produto só carrega as peças que usa.

## Não-objetivos

- Gaveta que se arrasta com o dedo e menu de navegação pronto: esperam um produto
  precisar.
- `Tooltip`: uma dica que só aparece com o cursor não existe no celular. O
  `Popover` com `openOnHover` atende os dois.

## Critério de aceite

- `site/tests/` passa para as dez, a 320px, no toque, no claro e no escuro, na
  marca padrão e na fictícia.
- Um produto que usa só o `Button` carrega menos de 5 KB, sem contar o React.

## Por que essa ordem

Depois da 0013: a gaveta e o painel existem para guardar as peças de formulário.
