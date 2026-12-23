# 0020 — option-list — Plan

## Abordagem

Peça composta com duas partes, `Root` e `Item`, sobre `<ul>` e `<button>` nativos. Sem
motor por baixo: não há foco nem estado para administrar.

## Decisões

- Peça própria, e não uma opção do `ToggleGroup` → ADR 0033.

## Decisões menores

- **Sem setas do teclado.** São botões comuns, e Tab passa por todos.
- **`role="list"` escrito no HTML.** Sem marcador, o Safari deixa de anunciar a lista.
- **O anel de foco fica para dentro**, porque a moldura corta o que passa dela.

## Verificação

Testes do componente e os que passam por todo componente (texto longo, toque, axe, foco,
movimento).

## Riscos / rollback

É uma peça nova, sem token novo: nada que existe muda.
