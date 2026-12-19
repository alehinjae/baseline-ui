<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Checkbox

Marca ou desmarca um item, sozinho ou numa lista.

## Quando usar

- A pessoa pode marcar vários itens de uma lista.
- É um aceite que só vale ao enviar o formulário.

## Quando não usar

| Situação                          | Em vez disso                                        |
| --------------------------------- | --------------------------------------------------- |
| A mudança vale na hora.           | Use [Switch](./Switch.md).                          |
| Só uma opção da lista pode valer. | Use [Select](./Select.md) ou ToggleGroup.           |
| São poucas opções de uma palavra. | Use [ToggleGroup](./ToggleGroup.md) com `multiple`. |

## Obrigatório

- Escreva o texto dentro do `Checkbox`: ele dá o nome e aumenta a área de toque.
- Numa lista, envolva os itens com `role="group"` e dê nome a ele.

## Recomendado

- Escreva o texto no afirmativo: marcado quer dizer sim.
- Use `indeterminate` só no item que resume os outros, quando parte deles está marcada.

## Teclado

| Tecla  | O que faz          |
| ------ | ------------------ |
| Espaço | Marca ou desmarca. |

## Exemplos

### Uma opção

```tsx
import { Checkbox } from 'baseline-ui'

export default function Copia() {
  return <Checkbox defaultChecked>Enviar uma cópia para mim</Checkbox>
}
```

Arquivo: [`examples/Checkbox/concordar.tsx`](../../examples/Checkbox/concordar.tsx)

### Lista com item que marca todos

```tsx
import { useState } from 'react'
import { Checkbox, Stack, Text } from 'baseline-ui'

const canais = ['E-mail', 'Mensagem', 'Telefone']

export default function Canais() {
  const [ligados, setLigados] = useState(['E-mail'])

  return (
    <Stack gap={1} role="group" aria-labelledby="canais">
      <Text as="span" variant="h4" id="canais">
        Como avisar
      </Text>
      <Checkbox
        checked={ligados.length === canais.length}
        indeterminate={ligados.length > 0 && ligados.length < canais.length}
        onCheckedChange={(todos) => setLigados(todos ? canais : [])}
      >
        Todos
      </Checkbox>
      {canais.map((canal) => (
        <Checkbox
          key={canal}
          checked={ligados.includes(canal)}
          onCheckedChange={(sim) =>
            setLigados(sim ? [...ligados, canal] : ligados.filter((c) => c !== canal))
          }
        >
          {canal}
        </Checkbox>
      ))}
    </Stack>
  )
}
```

Arquivo: [`examples/Checkbox/grupo.tsx`](../../examples/Checkbox/grupo.tsx)

## Contrato técnico

**Tipo:** `single` — comportamento herdado de `@base-ui/react/checkbox` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

**Classe CSS:** `bl-checkbox`

### Estados

- `checked`
- `unchecked`
- `indeterminate`
- `hover`
- `pressed`
- `focus-visible`
- `invalid`
- `disabled`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `space.2`             | `tokens/primitives.json`                            |
| `size.control-sm`     | `tokens/primitives.json`                            |
| `font.sans`           | `tokens/primitives.json`                            |
| `font-size.md`        | `tokens/primitives.json`                            |
| `size.icon-md`        | `tokens/primitives.json`                            |
| `radius.sm`           | `tokens/primitives.json`                            |
| `duration.fast`       | `tokens/primitives.json`                            |
| `easing.standard`     | `tokens/primitives.json`                            |
| `focus-ring.width`    | `tokens/primitives.json`                            |
| `focus-ring.offset`   | `tokens/primitives.json`                            |
| `color.text`          | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`            | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border-strong` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger`        | `tokens/semantic.light.json (e semantic.dark.json)` |
