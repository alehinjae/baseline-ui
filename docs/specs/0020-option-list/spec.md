# 0020 — option-list

Status: active
Owner: alehinjae
Related: ADR 0033, ADR 0030, Spec 0013

## Problema

Numa lateral, é comum oferecer visões ou filtros prontos: uma opção por linha, com texto
de várias palavras. Nenhuma peça serve. O `ToggleGroup` é para poucos itens curtos lado a
lado, o `Select` esconde as opções e a `Table` pede colunas. Cada produto acaba fazendo a
própria lista de botões.

## Objetivos

- `OptionList`: uma opção por linha, em uma moldura, com a escolhida marcada por mais do
  que a cor.
- A mesma marca de escolha da linha da `Table`: fundo e barra no começo.
- Texto longo desce de linha, sem cortar.

## Não-objetivos

- Marcar várias, buscar, agrupar ou mostrar uma segunda coluna. Para isso existem
  `Checkbox`, `Combobox` e `Table`.
- Guardar a escolha: quem usa diz qual está valendo.

## Critério de aceite

- As 6 entregas do `AGENTS.md`, com `check-css` sem valor solto.
- O leitor de tela recebe uma lista com nome, e só a escolhida como a atual.
- Nada passa da tela a 320px, e cada opção tem 44px no toque, nas duas marcas.

## Por que essa ordem

O `baseline-check` da Spec 0019 aponta a lista feita à mão no produto: faltava a peça
para pôr no lugar.
