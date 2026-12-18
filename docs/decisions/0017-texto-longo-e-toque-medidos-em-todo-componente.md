# 0017 — Texto longo e toque medidos em todo componente

Status: aceito | Data: 2026-12-18

## Contexto

O [estudo do aiforui.dev](../research/2026-12-aiforui.md) mostrou componentes
que passavam da tela com texto longo e controles que não respondiam ao toque.
Corrigir só esses casos deixaria o próximo componente livre para repetir o
erro. Regra escrita também não basta: o `AGENTS.md` já pedia tokens no lugar de
valor bruto, e oito componentes têm durações escritas à mão.

## Decisão

- Todo componente tem `src/components/<Nome>/<Nome>.stress.tsx`, com texto
  difícil. `check-manifest` falha se ele faltar.
- `site/tests/resistencia.e2e.ts` abre cada caso num celular simulado de 320px
  e mede: nada passa da tela nem da própria caixa; todo controle responde ao
  ser pressionado; o toque não deixa aparência de cursor; campo tem 16px.
- `src/long-text.css` aplica `overflow-wrap: break-word` a todo `bl-*`, como
  `reduced-motion.css` já faz com o movimento. Componente novo herda a regra.
- Os casos abrem em `/casos/<nome>/` no desenvolvimento e nos testes. O build
  publicado não os inclui.

## Alternativas rejeitadas

- **`overflow-wrap: anywhere` em tudo:** resolveria o Stack em linha sem
  `wrap`, mas um texto comprido espremeria o curto ao lado até quebrar letra
  por letra. É um erro pior, e em telas que hoje funcionam.
- **`wrap` ligado por padrão no Stack:** mudaria o layout de quem já usa.
- **Casos difíceis em `examples/`:** os exemplos são o que pessoas e agentes
  copiam, e vão no pacote. Conteúdo de teste atrapalharia.
- **Medir no jsdom:** ele não calcula layout.

## Consequências

- Stack em linha sem `wrap` ainda passa da tela com uma palavra longa. Button e
  Badge não quebram palavra longa. Os três casos viraram regra no manifest.
- O teste só acha os erros que descreve. Erro novo vira caso novo.
- O celular é simulado no Chromium. Safari e aparelho real continuam dependendo
  de uma pessoa.
- Telas montadas dentro dos produtos não passam por este teste.
