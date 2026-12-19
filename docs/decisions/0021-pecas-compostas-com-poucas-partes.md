# 0021 — Peças compostas com poucas partes

Status: aceito | Data: 2026-12-18

## Contexto

O Base UI divide uma lista flutuante em sete partes: `Portal`, `Positioner`,
`Popup`, `List`, `Item`, `ItemText` e `ItemIndicator`. A ordem é sempre a mesma.
Repassar todas, como no `Dialog`, faria cada tela repetir a mesma montagem, e
esquecer uma parte quebra a posição ou a leitura por leitor de tela.

## Decisão

Uma parte só é pública quando quem usa decide algo nela: o conteúdo, o rótulo ou
uma opção. As demais ficam dentro da peça:

- `Popup` inclui `Portal`, `Positioner` e `List`;
- `Control` inclui a moldura, o campo e os botões;
- `Item` inclui o texto e o sinal de escolhido;
- `Checkbox` é uma peça só, com o texto: sozinha, a caixa teria um alvo pequeno
  e nenhum nome.

## Alternativas rejeitadas

- **Repassar todas as partes.** Mais liberdade, mas é liberdade de errar: nenhum
  caso real pediu outra ordem.
- **Uma peça única, com `options`.** Curta, mas cada produto pediria uma opção a
  mais para o conteúdo do item, e o componente deixaria de ser neutro.

## Consequências

- `Dialog` continua como está: mudar quebraria quem já usa.
- Trocar o `Positioner` por outro exige mudar a peça aqui.
- O manifest lista só as partes públicas.
