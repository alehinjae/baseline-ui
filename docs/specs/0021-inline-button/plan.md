# 0021 — inline-button — Plan

## Abordagem

Wrapper fino sobre o `Button` do Base UI, como o `Button` daqui. No `Popover`, entra
como `render={<InlineButton />}`. No `Drawer`, uma borda em cada lado possível.

## Decisões

- Peça própria, e 24px de área de toque no lugar de 44px → ADR 0034.

## Decisões menores

- **Letra menor que a do texto em volta.** É um apoio: quem lê a frase não precisa parar.
- **Aberto, fica na cor de destaque**, para mostrar de onde saiu o balão.
- **A borda do `Drawer` vale também no modo claro**, como no `Dialog`.

## Verificação

Testes do componente, os que passam por todo componente, e um no navegador para a altura
da linha, a área do toque e a borda do `Drawer`.

## Riscos / rollback

A borda tira 1px da largura útil do `Drawer`.
