# 0013 — Regras de uso no manifest, exemplos como arquivos de código

Status: proposto | Data: 2026-12-18

## Contexto

A spec 0006 acrescenta regras de uso e exemplos aos 14 componentes. A
página do baseline-ui, a documentação gerada e o MCP precisam dos mesmos
dados, e exemplo errado é pior que nenhum: é o trecho que se copia.

## Decisão

- **Regras** vivem em `usage`, no `baseline.manifest.json`, como dados:
  `useWhen`, `avoidWhen` (com a alternativa), `rules` com nível `must` ou
  `should`, `keyboard` e `examples`.
- **Exemplos** vivem em `examples/<Componente>/<caso>.tsx`. O manifest
  guarda só título e caminho. Cada arquivo é completo, importa de
  `'baseline-ui'` e passa por tipos, lint e teste.

## Alternativas rejeitadas

- **Código como texto no manifest.** Um arquivo só, mas nenhuma ferramenta
  confere uma string: renomear uma prop deixaria o exemplo errado em
  silêncio.
- **Prosa em Markdown por componente.** Boa de ler, ruim de conferir, e
  seria uma segunda fonte ao lado do manifest.
- **Storybook.** Daria vitrine e MCP prontos, mas traz muitas dependências
  para um projeto de uma pessoa que já tem gerador e MCP próprios.
  Reavaliar se a página própria custar mais que isso.

## Consequências

- Componente novo passa de quatro para cinco entregas: a quinta são as
  regras e ao menos um exemplo. O build cobra.
- O manifest cresce; o MCP entrega um componente por vez.
- `examples/` vai no pacote publicado, junto do manifest que o cita.
