<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# NumberField

Campo para quantidade ou valor, com limites e formato do idioma.

## Quando usar

- O valor é uma conta: quantidade, preço, medida.

## Quando não usar

| Situação                                               | Em vez disso                                       |
| ------------------------------------------------------ | -------------------------------------------------- |
| O número é um código, como telefone, documento ou CEP. | Use [Field](./Field.md) com `inputMode="numeric"`. |
| São poucos valores possíveis.                          | Use [ToggleGroup](./ToggleGroup.md).               |

## Obrigatório

- Coloque `NumberField.Root` num `Field.Root`, com `Field.Label`.
- Passe `locale`: é ele que decide se 1.500 é mil e quinhentos ou um e meio.
- Trate `null`: campo vazio não é zero.

## Recomendado

- Reaja a `onValueCommitted`, que vem ao sair do campo, e não a cada tecla.
- Tire os botões com `steppers={false}` quando o valor é grande, como um preço.
- Diga os limites em `Field.Description`.

## Teclado

| Tecla            | O que faz                                   |
| ---------------- | ------------------------------------------- |
| ↑ e ↓            | Soma ou tira um passo.                      |
| Shift com ↑ ou ↓ | Soma ou tira um passo grande.               |
| Home e End       | Vai ao mínimo ou ao máximo, quando existem. |

## Exemplos

### Quantidade com limites

```tsx
import { Field, NumberField } from 'baseline-ui'

export default function Quantidade() {
  return (
    <Field.Root>
      <Field.Label>Convidados</Field.Label>
      <NumberField.Root defaultValue={2} min={1} max={12}>
        <NumberField.Control />
      </NumberField.Root>
      <Field.Description>De 1 a 12 pessoas.</Field.Description>
    </Field.Root>
  )
}
```

Arquivo: [`examples/NumberField/quantidade.tsx`](../../examples/NumberField/quantidade.tsx)

### Valor em dinheiro

```tsx
import { Field, NumberField } from 'baseline-ui'

export default function Orcamento() {
  return (
    <Field.Root>
      <Field.Label>Orçamento máximo</Field.Label>
      <NumberField.Root locale="pt-BR" min={0} step={100}>
        <NumberField.Control steppers={false} prefix="R$" placeholder="Sem limite" />
      </NumberField.Root>
    </Field.Root>
  )
}
```

Arquivo: [`examples/NumberField/valor.tsx`](../../examples/NumberField/valor.tsx)

## Contrato técnico

**Tipo:** `compound` — comportamento herdado de `@base-ui/react/number-field` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

### Partes

| Parte     | Estilizada pelo baseline-ui | Classe CSS                |
| --------- | --------------------------- | ------------------------- |
| `Root`    | sim                         | `bl-number-field`         |
| `Control` | sim                         | `bl-number-field-control` |

### Props

| Nome                      | Valores         | Default | Data-attribute |
| ------------------------- | --------------- | ------- | -------------- |
| `steppers` (em `Control`) | `true`, `false` | `true`  | `undefined`    |

#### Quando usar cada `steppers`

| Valor   | Quando usar                              |
| ------- | ---------------------------------------- |
| `true`  | Números pequenos, ajustados de um em um. |
| `false` | Números grandes, que a pessoa digita.    |

### Estados

- `hover`
- `pressed`
- `focus-visible`
- `invalid`
- `disabled`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `font.sans`           | `tokens/primitives.json`                            |
| `size.control-md`     | `tokens/primitives.json`                            |
| `font-size.md`        | `tokens/primitives.json`                            |
| `radius.md`           | `tokens/primitives.json`                            |
| `font-size.lg`        | `tokens/primitives.json`                            |
| `focus-ring.width`    | `tokens/primitives.json`                            |
| `focus-ring.offset`   | `tokens/primitives.json`                            |
| `space.3`             | `tokens/primitives.json`                            |
| `color.text`          | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`            | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border-strong` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`    | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`        | `tokens/semantic.light.json (e semantic.dark.json)` |
