<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Text

Todo texto da interface: títulos, parágrafos e legendas.

## Quando usar

- Há texto solto dentro de Card, Stack, Grid ou Tabs.Panel, que não definem cor nem tamanho de texto.

## Quando não usar

| Situação                           | Em vez disso                                 |
| ---------------------------------- | -------------------------------------------- |
| É o rótulo de um campo.            | Use `Field.Label`. Veja [Field](./Field.md). |
| É uma etiqueta curta de categoria. | Use [Badge](./Badge.md).                     |

## Obrigatório

- Escolha a variante pelo visual e a tag pela estrutura. Use `as` quando as duas não combinarem, sem pular níveis de título.
- Use um só `<h1>` por página.
- Dentro de outro parágrafo, título ou botão, use `as="span"`: as variantes `body` geram `<p>`.

## Recomendado

- `body-sm` e `muted-sm` têm 12 px: deixe para legendas, não para leitura corrida.

## Exemplos

### Hierarquia de uma página

```tsx
import { Stack, Text } from 'baseline-ui'

export default function Hierarquia() {
  return (
    <Stack gap={5}>
      <Text variant="h1">Relatório do mês</Text>
      <Stack gap={2}>
        {/* visual de h3, mas h2 no documento: a ordem dos títulos não pula nível */}
        <Text variant="h3" as="h2">
          Vendas
        </Text>
        <Text>O total cresceu 12% em relação ao mês anterior.</Text>
        <Text variant="muted-sm">Atualizado hoje às 9h</Text>
      </Stack>
    </Stack>
  )
}
```

Arquivo: [`examples/Text/hierarquia.tsx`](../../examples/Text/hierarquia.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-text`

### Props

| Nome      | Valores                                                                         | Default   | Data-attribute    |
| --------- | ------------------------------------------------------------------------------- | --------- | ----------------- |
| `variant` | `h1`, `h2`, `h3`, `h4`, `body-sm`, `body-md`, `body-lg`, `muted-sm`, `muted-md` | `body-md` | `data-bl-variant` |

#### Quando usar cada `variant`

| Valor      | Quando usar                                        |
| ---------- | -------------------------------------------------- |
| `h1`       | Título da página.                                  |
| `h2`       | Título de seção.                                   |
| `h3`       | Título de bloco ou cartão.                         |
| `h4`       | Título menor, dentro de um bloco.                  |
| `body-sm`  | Texto de apoio pequeno, em cor suave e peso médio. |
| `body-md`  | Texto comum.                                       |
| `body-lg`  | Texto de abertura ou destaque.                     |
| `muted-sm` | Legenda ou data, em linha (`<span>`).              |
| `muted-md` | Texto secundário, no tamanho comum.                |

### Tokens consumidos

| Token                  | Origem                                              |
| ---------------------- | --------------------------------------------------- |
| `font.heading`         | `tokens/primitives.json`                            |
| `font.sans`            | `tokens/primitives.json`                            |
| `font-size.xs`         | `tokens/primitives.json`                            |
| `font-size.md`         | `tokens/primitives.json`                            |
| `font-size.lg`         | `tokens/primitives.json`                            |
| `font-size.xl`         | `tokens/primitives.json`                            |
| `font-size.2xl`        | `tokens/primitives.json`                            |
| `font-weight.medium`   | `tokens/primitives.json`                            |
| `font-weight.semibold` | `tokens/primitives.json`                            |
| `font-weight.bold`     | `tokens/primitives.json`                            |
| `color.text`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`     | `tokens/semantic.light.json (e semantic.dark.json)` |
