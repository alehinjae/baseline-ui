<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# AppShell

Moldura da página: topo, conteúdo, rodapé e o atalho para pular ao conteúdo.

## Quando usar

- Toda página do produto: uma moldura só, com o conteúdo mudando dentro.

## Quando não usar

| Situação               | Em vez disso                                |
| ---------------------- | ------------------------------------------- |
| É uma parte da página. | Use [Section](./Section.md) ou PanelLayout. |

## Obrigatório

- Use uma por página: ela cria o `<main>`.
- Ponha a navegação em `header`, dentro de um `<nav>` com nome.

## Recomendado

- Em outro idioma, passe `skipLabel`.

## Teclado

| Tecla | O que faz                                         |
| ----- | ------------------------------------------------- |
| Tab   | Na primeira vez, mostra o atalho que pula o topo. |
| Enter | No atalho, leva o foco ao conteúdo.               |

## Exemplos

### Aplicativo simples

```tsx
import { AppShell, Button, PageHeader, Stack, Text } from 'baseline-ui'

export default function Aplicativo() {
  return (
    <AppShell
      header={
        <Stack direction="row" align="center" justify="between" gap={3} wrap>
          <Text as="span" variant="h4">
            Agenda
          </Text>
          <Button variant="ghost" size="sm">
            Minha conta
          </Button>
        </Stack>
      }
      footer={<Text variant="muted-sm">Versão 2.4</Text>}
    >
      <PageHeader title="Hoje" description="3 compromissos" />
    </AppShell>
  )
}
```

Arquivo: [`examples/AppShell/aplicativo.tsx`](../../examples/AppShell/aplicativo.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-app-shell`

### Estados

- `focus-visible`

### Tokens consumidos

| Token               | Origem                                              |
| ------------------- | --------------------------------------------------- |
| `font.sans`         | `tokens/primitives.json`                            |
| `space.2`           | `tokens/primitives.json`                            |
| `layer.toast`       | `tokens/primitives.json`                            |
| `space.3`           | `tokens/primitives.json`                            |
| `space.4`           | `tokens/primitives.json`                            |
| `radius.md`         | `tokens/primitives.json`                            |
| `focus-ring.width`  | `tokens/primitives.json`                            |
| `focus-ring.offset` | `tokens/primitives.json`                            |
| `size.page`         | `tokens/primitives.json`                            |
| `space.5`           | `tokens/primitives.json`                            |
| `space.9`           | `tokens/primitives.json`                            |
| `color.text`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`          | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent-text` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`      | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`      | `tokens/semantic.light.json (e semantic.dark.json)` |
