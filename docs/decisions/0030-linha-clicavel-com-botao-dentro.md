# 0030 — Linha clicável com um botão de verdade dentro

Status: proposto | Data: 2026-12-22

## Contexto

Numa tabela em que cada linha abre algo, a pessoa espera clicar em qualquer parte dela.
Mas um `<tr>` não recebe foco, e o leitor de tela não o anuncia como algo que se aciona.

## Decisão

- `Table.Row` recebe `onAction` e escuta o clique. É um atalho do mouse e do dedo.
- `Table.RowButton`, um `<button>` dentro do título da linha, é o caminho do teclado e
  do leitor de tela. Ele não tem ação própria: o clique dele sobe até a linha. Com um
  caminho só, a ação nunca acontece duas vezes.
- O clique não vale num controle de dentro, com um texto selecionado, nem quando vem de
  um diálogo aberto pela linha.
- ↑ e ↓ vão de um botão a outro, e Tab continua passando por todos.
- A linha selecionada tem uma barra no começo, e o botão dela leva `aria-current`.
- O anel de foco envolve a linha toda, porque é ela que responde.

## Alternativas rejeitadas

- **`role="button"` e `tabindex` no `<tr>`.** A linha deixa de ser linha: o leitor de tela
  perde as colunas, e um botão não pode ter outro dentro.
- **`role="grid"` com `aria-selected`.** Pede navegação por célula com as setas em toda a
  tabela, e muda o jeito de ler dela. `aria-selected` não vale fora disso.
- **Esticar o botão por cima da linha com CSS.** Não precisa de JavaScript, mas cobre o
  texto, que não dá mais para selecionar, e cada controle de dentro precisaria subir
  uma camada.

## Consequências

- Quem usa `onAction` precisa do `RowButton`. O tipo não obriga; a regra está no manifest.
- Um controle feito à mão, sem `tabindex` nem elemento nativo, aciona a linha junto.
