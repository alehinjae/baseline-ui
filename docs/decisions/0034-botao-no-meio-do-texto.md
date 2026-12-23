# 0034 — Botão no meio do texto, com área de toque menor

Status: aceito | Data: 2026-12-23

## Contexto

Um botão no meio da frase não pode ter 44px de altura: afastaria as linhas do parágrafo,
ou cobriria o toque das linhas vizinhas. Todos os outros controles seguem os 44px.

## Decisão

`InlineButton` é uma peça própria, só para o meio de uma frase ou o canto de um título.
Tem o tamanho do texto, e a área do toque passa 4px dele para cada lado, o que dá 24px ou
mais de altura. É o mínimo da WCAG 2.2 (2.5.8), que ainda abre exceção para alvo dentro
de frase.

O sublinhado é pontilhado, porque a linha cheia é a marca do link.

## Alternativas rejeitadas

- **Uma variante do `Button`.** Os tamanhos e os 44px não valeriam para ela, e a garantia
  do `Button` passaria a ter exceção.
- **Área de 44px invisível.** Em duas linhas seguidas, o toque numa acionaria a outra.
- **Etiqueta com contorno.** Confunde-se com `Badge` e com a etiqueta do `Text`, que não
  abrem nada.

## Consequências

- A garantia do alvo do dedo passa a citar essa exceção.
- Para uma ação importante, continua valendo o `Button`.
