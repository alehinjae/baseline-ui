<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Spinner

Indica espera sem previsão de término.

## Quando usar

- Carregar uma área ou aguardar uma resposta curta.

## Quando não usar

| Situação                   | Em vez disso                   |
| -------------------------- | ------------------------------ |
| Dá para medir o andamento. | Use [Progress](./Progress.md). |

## Obrigatório

- Sem texto ao lado, troque o `label` padrão por algo específico, como `label="Carregando projetos"`.
- Com texto ao lado, passe `aria-hidden="true"`, para a espera não ser anunciada duas vezes.

## Recomendado

- Dentro de Button, use `size="sm"`. A cor acompanha o texto do botão.
- Mostre um Spinner por área, não um por item da lista.

## Exemplos

### Carregando uma lista

```tsx
import { Spinner, Stack, Text } from 'baseline-ui'

export default function CarregandoLista() {
  return (
    <Stack direction="row" gap={2} align="center">
      {/* sem texto ao lado, use label="Carregando projetos" no lugar de aria-hidden */}
      <Spinner size="sm" aria-hidden="true" />
      <Text as="span" role="status">
        Carregando projetos…
      </Text>
    </Stack>
  )
}
```

Arquivo: [`examples/Spinner/carregando-lista.tsx`](../../examples/Spinner/carregando-lista.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-spinner`

### Props

| Nome   | Valores          | Default | Data-attribute |
| ------ | ---------------- | ------- | -------------- |
| `size` | `sm`, `md`, `lg` | `md`    | `data-bl-size` |

### Tokens consumidos

| Token           | Origem                                              |
| --------------- | --------------------------------------------------- |
| `color.border`  | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`  | `tokens/semantic.light.json (e semantic.dark.json)` |
| `radius.full`   | `tokens/primitives.json`                            |
| `space.4`       | `tokens/primitives.json`                            |
| `space.5`       | `tokens/primitives.json`                            |
| `space.6`       | `tokens/primitives.json`                            |
| `duration.spin` | `tokens/primitives.json`                            |
