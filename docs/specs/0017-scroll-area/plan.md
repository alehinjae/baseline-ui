# 0017 — scroll-area — Plan

## Abordagem

`ScrollArea` é uma peça só (ADR 0021) sobre a `ScrollArea` do Base UI. O `ref` e as
props de acessibilidade (`role`, `aria-label`) vão para a janela que rola, porque é
ela que quem usa precisa medir e rolar.

## Decisões menores

- **O aviso mede a altura do conteúdo, e não `scrollHeight`.** Uma animação que
  move uma mensagem para baixo aumenta o `scrollHeight` sem a lista ter crescido.
- **As bordas esmaecem quando há mais conteúdo**, para mostrar que a área rola.
- **No toque, a barra não recebe o dedo.** Assim ela não é um controle e não
  precisa de 44px.

## Verificação

Testes do componente e `site/tests/` medindo largura, aviso e foco no navegador.

## Riscos / rollback

É uma peça nova, e os tokens são novos: nada que existe muda.
