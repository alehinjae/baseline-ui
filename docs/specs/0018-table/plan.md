# 0018 — table — Plan

## Abordagem

Peça composta sem motor por baixo: o Base UI não tem tabela. As partes são as que quem
usa decide (ADR 0021): `Root`, `Header`, `Body`, `Row`, `Head`, `RowHeader`,
`RowButton`, `Cell`, `GroupHeader`, `Loading` e `Empty`. O `Root` junta a caixa e o
`<table>`: `className` e `style` vão para a caixa, e o resto, para a tabela.

## Decisões

- Como a linha clicável funciona no teclado → ADR 0030.
- Rolagem para o lado e cabeçalho preso, que brigam entre si → ADR 0031.

## Decisões menores

- **O papel de cada elemento vai escrito no HTML.** Em cartões, o `display` deixa de ser
  de tabela, e o navegador tiraria a tabela do leitor de tela.
- **`stacked` tem um ponto só, 640px da caixa.** O ADR 0022 deixa quem usa escolher o
  ponto. Aqui, cada ponto repetiria a folha de estilos dos cartões inteira; se um
  produto precisar de outro, a prop pode aceitar um nome de `breakpoint.*`.
- **O nome da coluna no cartão vem de `label`, em cada célula.** Copiar o texto do
  cabeçalho exigiria ler a página depois de pronta, e ela pularia.
- **`columns` nas partes que ocupam a tabela toda.** O HTML não tem "todas as colunas".
- **`density="compact"` ficou**, porque só troca tokens: no toque, a altura volta a 44px
  sozinha.
- **`GroupHeader` ficou**, porque o `scope="rowgroup"` é fácil de esquecer.
- **Não chama `useId` direto**: ele não existe no React 17, que o pacote aceita.

## Verificação

Testes do componente, `site/tests/tabela.e2e.ts` e os testes que passam por todo
componente (texto longo, toque, axe, foco, movimento).

## Riscos / rollback

É uma peça nova, sem token novo: nada que existe muda.
