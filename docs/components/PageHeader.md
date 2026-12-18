<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# PageHeader

Título da página, com resumo e ações que valem para ela toda.

## Quando usar

- No começo do conteúdo de cada página.

## Quando não usar

| Situação                           | Em vez disso                 |
| ---------------------------------- | ---------------------------- |
| É o título de um trecho da página. | Use [Section](./Section.md). |

## Obrigatório

- Use um por página: o título é o `h1`.

## Recomendado

- Deixe uma só ação em destaque; as outras, com `variant="outline"`.

## Exemplos

### Com resumo e ação

```tsx
import { Button, PageHeader } from 'baseline-ui'

export default function ComAcoes() {
  return (
    <PageHeader
      title="Projetos"
      description="12 ativos, 3 arquivados"
      actions={<Button>Novo projeto</Button>}
    />
  )
}
```

Arquivo: [`examples/PageHeader/com-acoes.tsx`](../../examples/PageHeader/com-acoes.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-page-header`

### Tokens consumidos

| Token                | Origem                                              |
| -------------------- | --------------------------------------------------- |
| `space.3`            | `tokens/primitives.json`                            |
| `space.5`            | `tokens/primitives.json`                            |
| `font.sans`          | `tokens/primitives.json`                            |
| `font.heading`       | `tokens/primitives.json`                            |
| `font-size.2xl`      | `tokens/primitives.json`                            |
| `font-weight.bold`   | `tokens/primitives.json`                            |
| `line-height.tight`  | `tokens/primitives.json`                            |
| `space.1`            | `tokens/primitives.json`                            |
| `font-size.md`       | `tokens/primitives.json`                            |
| `line-height.normal` | `tokens/primitives.json`                            |
| `space.2`            | `tokens/primitives.json`                            |
| `color.text`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`   | `tokens/semantic.light.json (e semantic.dark.json)` |
