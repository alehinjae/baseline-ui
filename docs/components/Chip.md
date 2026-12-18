<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Chip

Uma escolha que está valendo e pode ser removida com um toque.

## Quando usar

- Mostrar filtros ativos ou itens já escolhidos.

## Quando não usar

| Situação                                        | Em vez disso                         |
| ----------------------------------------------- | ------------------------------------ |
| O texto só informa, sem ação.                   | Use [Badge](./Badge.md).             |
| A pessoa liga e desliga a opção no mesmo lugar. | Use [ToggleGroup](./ToggleGroup.md). |

## Obrigatório

- Tocar em qualquer parte remove: não ponha outra ação dentro.

## Recomendado

- Agrupe vários com `role="group"` e um nome, como “Filtros ativos”.
- Ajuste `removeLabel` ao caso: com “Tirar o filtro”, o leitor de tela diz “Tirar o filtro Design”.

## Teclado

| Tecla           | O que faz |
| --------------- | --------- |
| Enter ou Espaço | Remove.   |

## Exemplos

### Filtros ativos

```tsx
import { useState } from 'react'
import { Button, Chip, Stack } from 'baseline-ui'

const todos = ['Design', 'Aberto', 'Este mês']

export default function FiltrosAtivos() {
  const [filtros, setFiltros] = useState(todos)

  return (
    <Stack direction="row" gap={2} wrap role="group" aria-label="Filtros ativos">
      {filtros.map((filtro) => (
        <Chip key={filtro} onRemove={() => setFiltros(filtros.filter((f) => f !== filtro))}>
          {filtro}
        </Chip>
      ))}
      {filtros.length === 0 && (
        <Button variant="ghost" size="sm" onClick={() => setFiltros(todos)}>
          Desfazer
        </Button>
      )}
    </Stack>
  )
}
```

Arquivo: [`examples/Chip/filtros-ativos.tsx`](../../examples/Chip/filtros-ativos.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-chip`

### Estados

- `hover`
- `pressed`
- `focus-visible`
- `disabled`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `space.2`             | `tokens/primitives.json`                            |
| `size.control-sm`     | `tokens/primitives.json`                            |
| `space.1`             | `tokens/primitives.json`                            |
| `space.3`             | `tokens/primitives.json`                            |
| `font.sans`           | `tokens/primitives.json`                            |
| `font-size.sm`        | `tokens/primitives.json`                            |
| `font-weight.medium`  | `tokens/primitives.json`                            |
| `radius.md`           | `tokens/primitives.json`                            |
| `duration.fast`       | `tokens/primitives.json`                            |
| `easing.standard`     | `tokens/primitives.json`                            |
| `focus-ring.width`    | `tokens/primitives.json`                            |
| `focus-ring.offset`   | `tokens/primitives.json`                            |
| `color.text`          | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border-strong` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`            | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`        | `tokens/semantic.light.json (e semantic.dark.json)` |
