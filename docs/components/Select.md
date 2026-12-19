<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Select

Escolhe uma opção numa lista que abre ao toque.

## Quando usar

- São de 4 a uns 15 itens, todos conhecidos.
- O espaço é curto, e a escolha atual basta ficar à vista.

## Quando não usar

| Situação                                                | Em vez disso                                 |
| ------------------------------------------------------- | -------------------------------------------- |
| São poucas opções e cabe mostrar todas.                 | Use [ToggleGroup](./ToggleGroup.md).         |
| A lista é longa, e a pessoa sabe o nome do que procura. | Use [Combobox](./Combobox.md).               |
| Cada item é uma ação, como duplicar ou excluir.         | Mostre botões: Select só guarda uma escolha. |

## Obrigatório

- Coloque `Select.Root` num `Field.Root`, com `Select.Label`. Sem rótulo à vista, passe `aria-label` ao `Trigger`.
- Passe `items` ao `Select.Root`, com valor e texto: é dele que sai o texto mostrado no campo fechado.
- Use `Select.Label`, e não `Field.Label`: o campo é um botão, e não uma caixa de texto.

## Recomendado

- Escreva o `placeholder` como um convite: “Escolha uma área”.
- Para testar se a lista está aberta, olhe `aria-expanded`: depois de fechada, ela pode continuar na página, escondida.

## Teclado

| Tecla                 | O que faz                              |
| --------------------- | -------------------------------------- |
| Enter, Espaço, ↑ ou ↓ | No campo, abre a lista na opção atual. |
| ↑ e ↓                 | Percorre as opções.                    |
| Letras                | Vai à opção que começa com elas.       |
| Enter                 | Escolhe e devolve o foco ao campo.     |
| Esc                   | Fecha sem mudar a escolha.             |

## Exemplos

### Ordenar uma lista

```tsx
import { Field, Select } from 'baseline-ui'

const ordens = { recentes: 'Mais recentes', antigos: 'Mais antigos', nome: 'Nome, de A a Z' }

export default function Ordenar() {
  return (
    <Field.Root>
      <Select.Root items={ordens} defaultValue="recentes">
        <Select.Label>Ordenar por</Select.Label>
        <Select.Trigger />
        <Select.Popup>
          {Object.entries(ordens).map(([valor, texto]) => (
            <Select.Item key={valor} value={valor}>
              {texto}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
    </Field.Root>
  )
}
```

Arquivo: [`examples/Select/ordenar.tsx`](../../examples/Select/ordenar.tsx)

### Em formulário, com erro

```tsx
import { useState, type FormEvent } from 'react'
import { Button, Field, Select, Stack } from 'baseline-ui'

const areas = { financeiro: 'Financeiro', suporte: 'Suporte', vendas: 'Vendas' }

export default function AreaDoPedido() {
  const [erro, setErro] = useState(false)

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    setErro(!new FormData(evento.currentTarget).get('area'))
  }

  return (
    <form onSubmit={enviar} noValidate>
      <Stack gap={4}>
        <Field.Root name="area" invalid={erro}>
          <Select.Root items={areas} onValueChange={() => setErro(false)}>
            <Select.Label>Área</Select.Label>
            <Select.Trigger placeholder="Escolha uma área" />
            <Select.Popup>
              {Object.entries(areas).map(([valor, texto]) => (
                <Select.Item key={valor} value={valor}>
                  {texto}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>
          <Field.Error match={erro}>Escolha a área que vai atender.</Field.Error>
        </Field.Root>
        <Stack direction="row">
          <Button type="submit">Enviar</Button>
        </Stack>
      </Stack>
    </form>
  )
}
```

Arquivo: [`examples/Select/formulario.tsx`](../../examples/Select/formulario.tsx)

## Contrato técnico

**Tipo:** `compound` — comportamento herdado de `@base-ui/react/select` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

### Partes

| Parte     | Estilizada pelo baseline-ui       | Classe CSS          |
| --------- | --------------------------------- | ------------------- |
| `Root`    | não (reexportado puro do Base UI) | —                   |
| `Label`   | sim                               | `bl-select-label`   |
| `Trigger` | sim                               | `bl-select-trigger` |
| `Popup`   | sim                               | `bl-select-popup`   |
| `Item`    | sim                               | `bl-select-item`    |

### Estados

- `placeholder`
- `open`
- `hover`
- `pressed`
- `highlighted`
- `selected`
- `focus-visible`
- `invalid`
- `disabled`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `font.sans`           | `tokens/primitives.json`                            |
| `font-size.md`        | `tokens/primitives.json`                            |
| `font-weight.medium`  | `tokens/primitives.json`                            |
| `space.2`             | `tokens/primitives.json`                            |
| `size.control-md`     | `tokens/primitives.json`                            |
| `space.1`             | `tokens/primitives.json`                            |
| `space.3`             | `tokens/primitives.json`                            |
| `radius.md`           | `tokens/primitives.json`                            |
| `duration.fast`       | `tokens/primitives.json`                            |
| `easing.standard`     | `tokens/primitives.json`                            |
| `font-size.lg`        | `tokens/primitives.json`                            |
| `focus-ring.width`    | `tokens/primitives.json`                            |
| `focus-ring.offset`   | `tokens/primitives.json`                            |
| `layer.popup`         | `tokens/primitives.json`                            |
| `shadow.popup`        | `tokens/primitives.json`                            |
| `space.4`             | `tokens/primitives.json`                            |
| `size.control-sm`     | `tokens/primitives.json`                            |
| `radius.sm`           | `tokens/primitives.json`                            |
| `color.text`          | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`            | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border-strong` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`    | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
