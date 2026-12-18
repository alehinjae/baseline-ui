<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Skeleton

Guarda o lugar do conteúdo enquanto ele carrega.

## Quando usar

- O formato do que vai chegar já é conhecido.

## Quando não usar

| Situação                                                 | Em vez disso                   |
| -------------------------------------------------------- | ------------------------------ |
| Não dá para prever o formato, ou a espera é de uma ação. | Use [Spinner](./Spinner.md).   |
| Dá para medir o quanto falta.                            | Use [Progress](./Progress.md). |

## Obrigatório

- Anuncie a espera com `aria-busy` na região: o Skeleton some para leitores de tela.
- Use o mesmo tamanho do conteúdo final, para nada se mover quando ele chegar.

## Recomendado

- Mostre poucos: os que cabem na tela bastam.

## Exemplos

### Cartão carregando

```tsx
import { Card, Skeleton, Stack } from 'baseline-ui'

export default function Carregando() {
  return (
    <Card aria-busy="true" role="group" aria-label="Últimas mensagens">
      <Stack gap={3}>
        <Skeleton variant="block" />
        <Skeleton />
        <Skeleton />
      </Stack>
    </Card>
  )
}
```

Arquivo: [`examples/Skeleton/carregando.tsx`](../../examples/Skeleton/carregando.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-skeleton`

### Props

| Nome      | Valores         | Default | Data-attribute    |
| --------- | --------------- | ------- | ----------------- |
| `variant` | `text`, `block` | `text`  | `data-bl-variant` |

#### Quando usar cada `variant`

| Valor   | Quando usar                                                |
| ------- | ---------------------------------------------------------- |
| `text`  | Uma linha de texto: acompanha o tamanho da letra em volta. |
| `block` | Imagem ou área: ocupa a altura que receber.                |

### Tokens consumidos

| Token              | Origem                                              |
| ------------------ | --------------------------------------------------- |
| `color.border`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `radius.sm`        | `tokens/primitives.json`                            |
| `duration.loop`    | `tokens/primitives.json`                            |
| `easing.symmetric` | `tokens/primitives.json`                            |
| `size.control-lg`  | `tokens/primitives.json`                            |
