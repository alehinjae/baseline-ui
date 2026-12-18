# 0014 — ButtonLink é um componente separado do Button

Status: proposto | Data: 2026-12-18

## Contexto

Faltava um link com cara de botão. O ADR 0002 sugeria
`<Button render={<a href="/x" />}>`, mas o Button do Base UI põe `type` ou
`role` de botão no que renderiza: o link pode ser anunciado como botão. A
saída era copiar classes e atributos para um `<a>` à mão.

## Decisão

`ButtonLink` é um componente próprio: renderiza um `<a>`, aceita as mesmas
`variant` e `size` do Button e usa o CSS dele. `render` troca o `<a>` pelo
link do roteador do produto, via `useRender` do Base UI.

## Alternativas rejeitadas

- **Prop `href` no Button.** Um componente com dois papéis, e tipos que
  mudam conforme a prop.
- **Um `Link` genérico.** Também cobriria links no meio do texto, que têm
  outro visual e ainda não foram pedidos. O nome fica livre para isso.

## Consequências

- O catálogo passa de 14 para 15 componentes.
- Mudança visual no Button vale para o ButtonLink sem trabalho extra.
