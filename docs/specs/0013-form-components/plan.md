# 0013 — form-components — Plan

## Abordagem

Comportamento do Base UI, aparência só com tokens. As partes que o Base UI exige
sempre na mesma ordem ficam dentro de `Popup`, `Control` e `Item` (ADR 0021).

## O que só o uso real mostrou

- `Combobox.Label` do Base UI não dá nome ao campo quando o campo fica na página,
  fora da lista. O nome vem de `Field.Label`.
- A lista do `Select` continua na página depois de fechada, escondida. Para saber
  se está aberta, olhe `aria-expanded`.
- O `Select` do Base UI trava a rolagem da página por padrão. Aqui, não: a página
  mudaria de largura a cada abertura.
- Com a lista aberta, o Base UI esconde o resto da página dos leitores de tela.
  Sair com Esc ou Tab devolve tudo.
- O Base UI pode embutir um `<style>` para esconder a barra de rolagem. Num site
  que proíbe isso, envolva o app com `CSPProvider disableStyleElements`.

## Verificação

Testes de cada componente, `npm run build` e os testes de `site/`.

## Riscos / rollback

São peças novas: nada que existe muda.
