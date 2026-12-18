# 0016 — Site neste repositório, com Astro e `package.json` próprio

Status: aceito | Data: 2026-12-18

## Contexto

O baseline-ui precisa de um lugar para ser visto inteiro (spec 0008). O
risco de todo site de design system é envelhecer longe do código.

## Decisão

- O site vive em `site/`, neste repositório, e lê o
  `baseline.manifest.json` e os arquivos de `examples/`. Nenhum nome de
  componente é escrito à mão nas páginas.
- Usa Astro: gera HTML pronto, e o React só entra nos exemplos, quando
  aparecem na tela.
- Tem `package.json` próprio. Instalar o baseline-ui pelo GitHub baixa as
  `devDependencies` da raiz, e o gerador do site pesaria em todo produto.
- Mostra o código da `main`, não o último pacote publicado.
- O visual é o próprio baseline-ui, sem tema extra.

## Alternativas rejeitadas

- **Storybook:** traz muitas dependências e um visual que não é o nosso.
- **Repositório separado:** exigiria lembrar de atualizar os dois.
- **Vite com React puro:** mandaria JavaScript até para páginas só de texto.

## Consequências

- Componente novo no manifest aparece no site sem mudar o site.
- Um exemplo quebrado derruba o build do site, no CI.
- Os testes em navegador real (axe, teclado, rolagem lateral) cobrem o que
  o jsdom não vê.
- O site usa tamanhos de título maiores que os tokens oferecem. Ficam em
  `site/src/site.css` até outro produto precisar deles.
