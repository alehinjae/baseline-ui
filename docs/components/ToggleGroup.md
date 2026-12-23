<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# ToggleGroup

Mostra poucas opções lado a lado, para marcar uma ou várias.

## Quando usar

- São de 2 a uns 7 itens de texto curto.
- Ver todas as opções de uma vez ajuda a escolher.

## Quando não usar

| Situação                                                   | Em vez disso                                               |
| ---------------------------------------------------------- | ---------------------------------------------------------- |
| São muitas opções ou textos longos.                        | Use [Select](./Select.md), ou Checkbox para marcar várias. |
| Os textos têm várias palavras e cabem um embaixo do outro. | Use [OptionList](./OptionList.md).                         |
| Cada opção mostra uma seção diferente da tela.             | Use [Tabs](./Tabs.md).                                     |
| É só ligar ou desligar uma coisa.                          | Use [Switch](./Switch.md).                                 |

## Obrigatório

- Dê nome ao grupo, com `aria-label` ou `aria-labelledby` em `ToggleGroup.Root`.
- `value` é sempre uma lista, mesmo quando só uma opção pode ser marcada.
- Tocar na opção marcada desmarca. Se uma precisa ficar marcada, ignore a mudança que traz a lista vazia.

## Recomendado

- Use `attached` com até 5 opções curtas: elas dividem a largura por igual.

## Teclado

| Tecla           | O que faz                                |
| --------------- | ---------------------------------------- |
| Tab             | Entra no grupo e sai dele.               |
| ← e →           | Move o foco entre as opções, sem marcar. |
| Enter ou Espaço | Marca ou desmarca a opção em foco.       |

## Exemplos

### Uma opção por vez

```tsx
import { ToggleGroup } from 'baseline-ui'

export default function Periodo() {
  return (
    <ToggleGroup.Root attached aria-label="Período" defaultValue={['semana']}>
      <ToggleGroup.Item value="dia">Dia</ToggleGroup.Item>
      <ToggleGroup.Item value="semana">Semana</ToggleGroup.Item>
      <ToggleGroup.Item value="mes">Mês</ToggleGroup.Item>
    </ToggleGroup.Root>
  )
}
```

Arquivo: [`examples/ToggleGroup/periodo.tsx`](../../examples/ToggleGroup/periodo.tsx)

### Várias ao mesmo tempo

```tsx
import { Stack, Text, ToggleGroup } from 'baseline-ui'

export default function Turnos() {
  return (
    <Stack gap={2}>
      <Text as="span" variant="h4" id="turnos">
        Turnos
      </Text>
      <ToggleGroup.Root multiple aria-labelledby="turnos" defaultValue={['manha', 'tarde']}>
        <ToggleGroup.Item value="manha">Manhã</ToggleGroup.Item>
        <ToggleGroup.Item value="tarde">Tarde</ToggleGroup.Item>
        <ToggleGroup.Item value="noite">Noite</ToggleGroup.Item>
        <ToggleGroup.Item value="madrugada">Madrugada</ToggleGroup.Item>
      </ToggleGroup.Root>
    </Stack>
  )
}
```

Arquivo: [`examples/ToggleGroup/varios.tsx`](../../examples/ToggleGroup/varios.tsx)

## Contrato técnico

**Tipo:** `compound` — comportamento herdado de `@base-ui/react/toggle-group` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

### Partes

| Parte  | Estilizada pelo baseline-ui | Classe CSS             |
| ------ | --------------------------- | ---------------------- |
| `Root` | sim                         | `bl-toggle-group`      |
| `Item` | sim                         | `bl-toggle-group-item` |

### Props

| Nome                   | Valores         | Default | Data-attribute |
| ---------------------- | --------------- | ------- | -------------- |
| `attached` (em `Root`) | `false`, `true` | `false` | `undefined`    |

#### Quando usar cada `attached`

| Valor   | Quando usar                                          |
| ------- | ---------------------------------------------------- |
| `false` | Opções soltas, que descem de linha quando não cabem. |
| `true`  | Opções coladas e da mesma largura, numa linha só.    |

### Estados

- `selected`
- `hover`
- `pressed`
- `focus-visible`
- `disabled`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `space.2`             | `tokens/primitives.json`                            |
| `font.sans`           | `tokens/primitives.json`                            |
| `size.control-sm`     | `tokens/primitives.json`                            |
| `space.1`             | `tokens/primitives.json`                            |
| `space.3`             | `tokens/primitives.json`                            |
| `font-size.sm`        | `tokens/primitives.json`                            |
| `font-weight.medium`  | `tokens/primitives.json`                            |
| `radius.md`           | `tokens/primitives.json`                            |
| `duration.fast`       | `tokens/primitives.json`                            |
| `easing.standard`     | `tokens/primitives.json`                            |
| `focus-ring.width`    | `tokens/primitives.json`                            |
| `focus-ring.offset`   | `tokens/primitives.json`                            |
| `color.text`          | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`            | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border-strong` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`        | `tokens/semantic.light.json (e semantic.dark.json)` |
