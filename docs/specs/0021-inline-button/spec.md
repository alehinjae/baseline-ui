# 0021 — inline-button

Status: active
Owner: alehinjae
Related: ADR 0034, Spec 0009, Spec 0020

## Problema

Mostrar a fonte de um dado ou explicar um termo pede um botão no meio da frase. O
`Button` mais discreto ainda é alto e forte: afasta as linhas e disputa atenção com o
dado. Os produtos acabam mudando a aparência do gatilho do `Popover` por conta própria.

E o `Drawer` é a única peça que abre por cima da página sem borda. No modo escuro, onde
a sombra quase não aparece, ele se mistura com o que está atrás.

## Objetivos

- `InlineButton`: um botão com cara de texto, pontilhado, que não muda a altura da linha.
- O `Drawer` ganha a mesma borda do `Dialog` e do `Popover`, no lado que encosta na página.

## Não-objetivos

- Variantes de cor ou de tamanho.
- Servir de link. Para ir a outra página, continua sendo `<a>`.

## Critério de aceite

- As 6 entregas do `AGENTS.md`, com `check-css` sem valor solto.
- A linha da frase tem a mesma altura com e sem o botão.
- A área do toque tem pelo menos 24px de altura.
- Texto longo desce de linha a 320px, nas duas marcas.

## Por que essa ordem

O `baseline-check` da Spec 0019 aponta esse gatilho refeito à mão no produto: faltava a
peça para pôr no lugar.
