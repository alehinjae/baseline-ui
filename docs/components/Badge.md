<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Badge

Etiqueta curta que classifica um item.

## Quando usar

- Marcar categoria, tipo ou situação de um item numa lista ou num cartão.

## Quando não usar

| Situação                                 | Em vez disso                               |
| ---------------------------------------- | ------------------------------------------ |
| É uma mensagem que pede atenção ou ação. | Use [Alert](./Alert.md).                   |
| A pessoa precisa clicar.                 | Use [Button](./Button.md) com `size="sm"`. |

## Obrigatório

- O texto precisa fazer sentido sem a cor.
- Não ponha dado de uma pessoa, como e-mail ou link. A etiqueta não quebra uma palavra longa, e ela passaria da tela. Use Text.

## Recomendado

- Use uma ou duas palavras, sem ponto final.
- Mantenha a mesma cor para a mesma categoria no produto inteiro.
- Evite `red` e `orange` em categorias neutras: parecem erro e aviso.
- Para categorias do produto, use `category-1` a `category-6`: não têm significado próprio, e cada marca escolhe as cores.

## Exemplos

### Categorias de um item

```tsx
import { Badge, Stack } from 'baseline-ui'

export default function Categorias() {
  return (
    <Stack direction="row" gap={2} wrap>
      <Badge variant="category-1">Vídeo</Badge>
      <Badge variant="category-3">Texto</Badge>
      <Badge>Rascunho</Badge>
    </Stack>
  )
}
```

Arquivo: [`examples/Badge/categorias.tsx`](../../examples/Badge/categorias.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-badge`

### Props

| Nome      | Valores                                                                                                                      | Default | Data-attribute    |
| --------- | ---------------------------------------------------------------------------------------------------------------------------- | ------- | ----------------- |
| `variant` | `gray`, `blue`, `green`, `orange`, `red`, `category-1`, `category-2`, `category-3`, `category-4`, `category-5`, `category-6` | `gray`  | `data-bl-variant` |

Nomes antigos, aceitos até a 1.0:

- `variant="purple"` virou `variant="category-1"`
- `variant="pink"` virou `variant="category-2"`

### Tokens consumidos

| Token                          | Origem                                              |
| ------------------------------ | --------------------------------------------------- |
| `color.bg-subtle`              | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`             | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`                 | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.info-soft-bg`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.info-soft-text`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.info-soft-border`       | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.success-soft-bg`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.success-soft-text`      | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.success-soft-border`    | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.warning-soft-bg`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.warning-soft-text`      | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.warning-soft-border`    | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger-soft-bg`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger-soft-text`       | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger-soft-border`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-1-soft-bg`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-1-soft-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-1-soft-border` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-2-soft-bg`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-2-soft-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-2-soft-border` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-3-soft-bg`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-3-soft-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-3-soft-border` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-4-soft-bg`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-4-soft-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-4-soft-border` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-5-soft-bg`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-5-soft-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-5-soft-border` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-6-soft-bg`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-6-soft-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.category-6-soft-border` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `space.1`                      | `tokens/primitives.json`                            |
| `space.2`                      | `tokens/primitives.json`                            |
| `radius.sm`                    | `tokens/primitives.json`                            |
| `font.sans`                    | `tokens/primitives.json`                            |
| `font-size.xs`                 | `tokens/primitives.json`                            |
| `font-weight.medium`           | `tokens/primitives.json`                            |
| `line-height.compact`          | `tokens/primitives.json`                            |
