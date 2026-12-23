# 0033 — Lista de opções separada do ToggleGroup

Status: aceito | Data: 2026-12-23

## Contexto

Uma lista vertical de visões prontas parece um `ToggleGroup` em pé: uma opção por vez, a
escolhida marcada. Mas o comportamento é outro.

## Decisão

`OptionList` é uma peça própria: uma lista de botões, em que `selected` diz qual está
valendo e vira `aria-current`.

- Tocar na escolhida aciona de novo, em vez de desmarcar.
- Pode não haver nenhuma escolhida, e quem decide isso é a tela, não a lista.
- O leitor de tela diz que é uma lista e quantas opções há.

## Alternativas rejeitadas

- **`ToggleGroup` com uma opção de direção.** Tocar na escolhida desmarca, e o valor é
  sempre uma lista. A pessoa teria que desfazer os dois comportamentos em cada uso.
- **`aria-pressed`.** Anuncia um botão que liga e desliga, o que esta lista não faz. A
  linha escolhida da `Table` já usa `aria-current` (ADR 0030).
- **`role="listbox"`.** É um campo de formulário: pede setas, um foco só e um valor.
- **`Table` de uma coluna.** O leitor de tela anunciaria uma tabela onde não há colunas.

## Consequências

- A marca da escolhida está escrita em dois lugares, aqui e na `Table`. Mudar uma pede
  mudar a outra.
