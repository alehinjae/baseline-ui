<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Combobox

Campo de texto que sugere opções enquanto a pessoa digita.

## Quando usar

- A lista é longa, e a pessoa sabe parte do nome.
- A busca junta tipos diferentes de resultado.

## Quando não usar

| Situação                                   | Em vez disso               |
| ------------------------------------------ | -------------------------- |
| A lista é curta.                           | Use [Select](./Select.md). |
| Qualquer texto vale, e não só os da lista. | Use [Field](./Field.md).   |

## Obrigatório

- Coloque `Combobox.Root` num `Field.Root`, com `Field.Label`: é ele que dá nome ao campo.
- Diga o que aconteceu quando nada combina, com `empty` no `Popup`. Sem `empty`, a lista vazia não aparece.

## Recomendado

- Para somar itens a uma lista, mantenha `value={null}` e limpe `inputValue` a cada escolha.
- Use `detail` no `Item` para separar nomes iguais, e não para repetir o nome.
- Filtrando no servidor, passe `filter={null}` e troque `items` a cada resposta.

## Teclado

| Tecla  | O que faz                              |
| ------ | -------------------------------------- |
| Letras | Filtra e abre a lista.                 |
| ↑ e ↓  | Percorre as opções sem sair do campo.  |
| Enter  | Escolhe a opção em destaque.           |
| Esc    | Fecha a lista; de novo, limpa o campo. |

## Exemplos

### Escolher numa lista longa

```tsx
import { Combobox, Field } from 'baseline-ui'

const paises = ['Angola', 'Argentina', 'Brasil', 'Cabo Verde', 'Chile', 'Moçambique', 'Portugal']

export default function Pais() {
  return (
    <Field.Root>
      <Field.Label>País</Field.Label>
      <Combobox.Root items={paises}>
        <Combobox.Input placeholder="Digite para procurar" />
        <Combobox.Popup empty="Nenhum país com esse nome.">
          {(pais: string) => (
            <Combobox.Item key={pais} value={pais}>
              {pais}
            </Combobox.Item>
          )}
        </Combobox.Popup>
      </Combobox.Root>
    </Field.Root>
  )
}
```

Arquivo: [`examples/Combobox/pais.tsx`](../../examples/Combobox/pais.tsx)

### Somar vários, um por vez

```tsx
import { useState } from 'react'
import { Combobox, Field, Stack, Text } from 'baseline-ui'

interface Pessoa {
  id: string
  nome: string
  equipe: string
}
const pessoas: Pessoa[] = [
  { id: 'ana', nome: 'Ana Prado', equipe: 'Design' },
  { id: 'caio', nome: 'Caio Reis', equipe: 'Suporte' },
  { id: 'lia', nome: 'Lia Moura', equipe: 'Design' },
]

export default function Adicionar() {
  const [texto, setTexto] = useState('')
  const [escolhidas, setEscolhidas] = useState<Pessoa[]>([])
  const restantes = pessoas.filter((p) => !escolhidas.includes(p))

  return (
    <Stack gap={3}>
      <Field.Root>
        <Field.Label>Adicionar pessoa</Field.Label>
        {/* value={null}: escolher soma à lista e limpa o campo, pronto para a próxima */}
        <Combobox.Root
          items={restantes}
          itemToStringLabel={(p: Pessoa) => p.nome}
          value={null}
          inputValue={texto}
          onInputValueChange={setTexto}
          onValueChange={(pessoa: Pessoa | null) => {
            if (!pessoa) return
            setEscolhidas([...escolhidas, pessoa])
            setTexto('')
          }}
          autoHighlight
        >
          <Combobox.Input placeholder="Nome" />
          <Combobox.Popup empty="Ninguém com esse nome.">
            {(p: Pessoa) => (
              <Combobox.Item key={p.id} value={p} detail={p.equipe}>
                {p.nome}
              </Combobox.Item>
            )}
          </Combobox.Popup>
        </Combobox.Root>
      </Field.Root>
      <Text role="status">
        {escolhidas.length
          ? `Na equipe: ${escolhidas.map((p) => p.nome).join(', ')}`
          : 'Ninguém ainda.'}
      </Text>
    </Stack>
  )
}
```

Arquivo: [`examples/Combobox/adicionar.tsx`](../../examples/Combobox/adicionar.tsx)

## Contrato técnico

**Tipo:** `compound` — comportamento herdado de `@base-ui/react/combobox` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

### Partes

| Parte   | Estilizada pelo baseline-ui       | Classe CSS            |
| ------- | --------------------------------- | --------------------- |
| `Root`  | não (reexportado puro do Base UI) | —                     |
| `Input` | sim                               | `bl-combobox-control` |
| `Popup` | sim                               | `bl-combobox-popup`   |
| `Item`  | sim                               | `bl-combobox-item`    |

### Props

| Nome                | Valores    | Default | Data-attribute |
| ------------------- | ---------- | ------- | -------------- |
| `size` (em `Input`) | `md`, `lg` | `md`    | `undefined`    |

#### Quando usar cada `size`

| Valor | Quando usar                              |
| ----- | ---------------------------------------- |
| `md`  | Em formulário, ao lado de outros campos. |
| `lg`  | Como a busca principal de uma página.    |

### Estados

- `open`
- `highlighted`
- `empty`
- `focus-visible`
- `invalid`
- `disabled`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `space.2`             | `tokens/primitives.json`                            |
| `size.control-md`     | `tokens/primitives.json`                            |
| `space.3`             | `tokens/primitives.json`                            |
| `font.sans`           | `tokens/primitives.json`                            |
| `font-size.md`        | `tokens/primitives.json`                            |
| `radius.md`           | `tokens/primitives.json`                            |
| `font-size.lg`        | `tokens/primitives.json`                            |
| `size.control-lg`     | `tokens/primitives.json`                            |
| `space.4`             | `tokens/primitives.json`                            |
| `focus-ring.width`    | `tokens/primitives.json`                            |
| `focus-ring.offset`   | `tokens/primitives.json`                            |
| `layer.popup`         | `tokens/primitives.json`                            |
| `space.1`             | `tokens/primitives.json`                            |
| `shadow.popup`        | `tokens/primitives.json`                            |
| `duration.fast`       | `tokens/primitives.json`                            |
| `easing.standard`     | `tokens/primitives.json`                            |
| `size.control-sm`     | `tokens/primitives.json`                            |
| `radius.sm`           | `tokens/primitives.json`                            |
| `font-size.sm`        | `tokens/primitives.json`                            |
| `color.text`          | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg`            | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border-strong` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`    | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent-text`   | `tokens/semantic.light.json (e semantic.dark.json)` |
