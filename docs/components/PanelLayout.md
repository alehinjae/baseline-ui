<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# PanelLayout

Um painel estreito ao lado do conteúdo, que se adapta ao espaço.

## Quando usar

- Filtros ao lado de uma lista, ou um resumo ao lado dos detalhes.

## Quando não usar

| Situação                               | Em vez disso                            |
| -------------------------------------- | --------------------------------------- |
| Os dois lados têm a mesma importância. | Use [Grid](./Grid.md) com duas colunas. |

## Obrigatório

- Dê nome ao painel com `panelLabel`.
- Com `narrow="hide"`, ofereça o mesmo conteúdo de outro jeito, como um Drawer.

## Recomendado

- A largura que conta é a que a estrutura recebeu, e não a da tela.

## Exemplos

### Lista com filtros

```tsx
import { Card, Checkbox, PanelLayout, Stack, Text } from 'baseline-ui'

export default function ListaComFiltros() {
  return (
    <PanelLayout
      panelLabel="Filtros"
      panel={
        <Stack gap={1}>
          <Checkbox defaultChecked>Aberto</Checkbox>
          <Checkbox>Em andamento</Checkbox>
          <Checkbox>Concluído</Checkbox>
        </Stack>
      }
    >
      <Stack gap={3}>
        <Card>
          <Text>Trocar a lâmpada do corredor</Text>
        </Card>
        <Card>
          <Text>Revisar o contrato de limpeza</Text>
        </Card>
      </Stack>
    </PanelLayout>
  )
}
```

Arquivo: [`examples/PanelLayout/lista-com-filtros.tsx`](../../examples/PanelLayout/lista-com-filtros.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-panel-layout`

### Props

| Nome      | Valores         | Default | Data-attribute     |
| --------- | --------------- | ------- | ------------------ |
| `side`    | `start`, `end`  | `start` | `data-bl-side`     |
| `splitAt` | `md`, `lg`      | `md`    | `data-bl-split-at` |
| `narrow`  | `stack`, `hide` | `stack` | `data-bl-narrow`   |

#### Quando usar cada `side`

| Valor   | Quando usar                             |
| ------- | --------------------------------------- |
| `start` | O painel muda o conteúdo, como filtros. |
| `end`   | O painel resume o conteúdo.             |

#### Quando usar cada `splitAt`

| Valor | Quando usar                                                               |
| ----- | ------------------------------------------------------------------------- |
| `md`  | Lado a lado a partir de 768px.                                            |
| `lg`  | Lado a lado a partir de 1024px, quando o conteúdo precisa de mais espaço. |

#### Quando usar cada `narrow`

| Valor   | Quando usar                                            |
| ------- | ------------------------------------------------------ |
| `stack` | Sem espaço, um fica acima do outro.                    |
| `hide`  | Sem espaço, o painel sai da página: ofereça um Drawer. |

### Tokens consumidos

| Token        | Origem                   |
| ------------ | ------------------------ |
| `space.5`    | `tokens/primitives.json` |
| `size.panel` | `tokens/primitives.json` |
