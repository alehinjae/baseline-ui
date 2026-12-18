<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# EmptyState

Explica por que não há nada na tela e o que fazer.

## Quando usar

- Uma busca ou um filtro não achou nada.
- A lista ainda não tem o primeiro item.

## Quando não usar

| Situação                        | Em vez disso                                    |
| ------------------------------- | ----------------------------------------------- |
| Algo deu errado.                | Use [Alert](./Alert.md) com `variant="danger"`. |
| O conteúdo ainda está chegando. | Use [Skeleton](./Skeleton.md).                  |

## Obrigatório

- Diga a causa no título: “Nenhum pedido com esses filtros”, e não “Vazio”.

## Recomendado

- Ofereça um próximo passo em `action`.
- Escolha `titleAs` pela ordem dos títulos da página; a aparência não muda.

## Exemplos

### Busca sem resultado

```tsx
import { Button, EmptyState } from 'baseline-ui'

export default function SemResultado() {
  return (
    <EmptyState
      title="Nenhum pedido com esses filtros"
      titleAs="h4"
      action={<Button variant="outline">Tirar o filtro de data</Button>}
    >
      Há 12 pedidos fora do período escolhido.
    </EmptyState>
  )
}
```

Arquivo: [`examples/EmptyState/sem-resultado.tsx`](../../examples/EmptyState/sem-resultado.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-empty-state`

### Props

| Nome      | Valores          | Default | Data-attribute |
| --------- | ---------------- | ------- | -------------- |
| `titleAs` | `h2`, `h3`, `h4` | `h2`    | `undefined`    |

### Tokens consumidos

| Token                  | Origem                                              |
| ---------------------- | --------------------------------------------------- |
| `space.2`              | `tokens/primitives.json`                            |
| `space.7`              | `tokens/primitives.json`                            |
| `font.sans`            | `tokens/primitives.json`                            |
| `font.heading`         | `tokens/primitives.json`                            |
| `font-size.xl`         | `tokens/primitives.json`                            |
| `font-weight.semibold` | `tokens/primitives.json`                            |
| `line-height.compact`  | `tokens/primitives.json`                            |
| `font-size.md`         | `tokens/primitives.json`                            |
| `line-height.normal`   | `tokens/primitives.json`                            |
| `color.text`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`     | `tokens/semantic.light.json (e semantic.dark.json)` |
