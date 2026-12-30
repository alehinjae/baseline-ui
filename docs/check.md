# Conferir a tela do produto

`baseline-check` lê o código da tela e reprova o que foge do baseline-ui
([ADR 0032](./decisions/0032-conferencia-no-produto-que-usa-o-pacote.md)). Vem pronto
no pacote e não instala mais nada.

## Ligar num produto

O jeito mais curto é o [`baseline-init`](./setup.md), que faz os passos abaixo. À mão:

1. **Uma vez**, se o produto já tem peças próprias:

   ```bash
   npx baseline-check src --start
   ```

   Isso grava as pendências de hoje em `baseline.exceptions.json`. Guarde o arquivo no
   git. Num produto novo, pule este passo.

2. No `package.json`, antes do build:

   ```json
   { "scripts": { "prebuild": "baseline-check src" } }
   ```

3. No CI, compare também com o commit anterior:

   ```bash
   npx baseline-check src --since origin/main
   ```

   O CI precisa baixar o histórico (`fetch-depth: 0` no `actions/checkout`).

## O que ele reprova

| Regra                | Exemplo                                              | Em vez disso                |
| -------------------- | ---------------------------------------------------- | --------------------------- |
| `raw-element`        | `<button>`, `<table>`, `<details>`                   | o componente que ele indica |
| `fake-control`       | `<div onClick>`, `<span role="tab">`                 | Button, Tabs, link          |
| `other-library`      | `import … from '@radix-ui/…'`                        | o componente daqui          |
| `component-override` | `.x .bl-button { padding }`, ou por `className`      | uma variante                |
| `invented-look`      | fundo, borda, sombra ou contorno numa classe própria | Card, Alert, Badge          |
| `inline-style`       | `style={{ background }}`                             | o componente                |
| `raw-value`          | `#fff`, `13px` na letra, `200ms`                     | `var(--bl-*)`               |
| `unknown-token`      | `var(--bl-color-acent)`                              | o nome certo, em `tokens/`  |

O comando aceita mais de uma pasta: `npx baseline-check app components`.

Continua livre: texto, título, lista e link comuns; grade, espaço e tamanho com
tokens; e onde um componente fica na tela (`margin`, `flex`, `width`).

## Quando ele reprovar

1. A peça existe? Use. As regras estão em `docs/components/`.
2. Existe, mas falta uma variante? Peça aqui.
3. Não existe? **Pergunte ao dono do produto.** A peça nova nasce aqui, com as seis
   entregas do `AGENTS.md`.

## A lista de exceções

- `debt` só diminui. Resolveu um item? `npx baseline-check src --shrink`.
- `approved` é o que o dono do produto aceitou, com o motivo:

  ```json
  {
    "file": "src/Menu.tsx",
    "rule": "raw-element",
    "what": "<button>",
    "reason": "falta um componente de menu; pedido em aberto"
  }
  ```

## O que ele ainda não vê

- Classes utilitárias do Tailwind.
- Uma classe que passa por um componente do produto antes de chegar ao daqui.
- Letra e cor de texto numa peça própria, quando vêm de token.
