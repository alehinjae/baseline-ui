<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# OptionList

Lista com uma opção por linha, que mostra qual está valendo.

## Quando usar

- Oferecer visões ou filtros prontos, numa lateral ou coluna estreita.
- Os textos têm várias palavras, e ver todos ajuda a escolher.

## Quando não usar

| Situação                                                       | Em vez disso                                      |
| -------------------------------------------------------------- | ------------------------------------------------- |
| São poucos itens de texto curto.                               | Use [ToggleGroup](./ToggleGroup.md).              |
| É um campo de formulário, ou falta espaço para mostrar tudo.   | Use [Select](./Select.md).                        |
| Cada linha tem mais de uma informação, como nome e quantidade. | Use [Table](./Table.md), com `onAction` na linha. |
| A pessoa pode marcar várias.                                   | Use [Checkbox](./Checkbox.md).                    |

## Obrigatório

- Dê nome à lista, com `aria-label` ou `aria-labelledby` em `OptionList.Root`.
- Marque no máximo uma opção com `selected`. A lista não guarda a escolha: quem diz qual está valendo é a sua tela.
- Tocar na opção escolhida aciona de novo, sem desmarcar. Para desfazer, ofereça outro botão.

## Recomendado

- Com muitas opções, mostre as principais e deixe o resto atrás de um Button, como “Mais 5 visões”.

## Teclado

| Tecla           | O que faz                |
| --------------- | ------------------------ |
| Tab             | Passa por cada opção.    |
| Enter ou Espaço | Escolhe a opção em foco. |

## Exemplos

### Visões prontas

```tsx
import { OptionList, Stack, Text } from 'baseline-ui'
import { useState } from 'react'

const visoes = [
  'Entregas de hoje',
  'Atrasadas há mais de dois dias',
  'Sem responsável definido',
  'Concluídas nesta semana',
]

export default function VisoesProntas() {
  const [atual, setAtual] = useState(visoes[1])
  return (
    <Stack gap={2}>
      <Text as="span" variant="h4" id="visoes">
        Visões prontas
      </Text>
      <OptionList.Root aria-labelledby="visoes">
        {visoes.map((visao) => (
          <OptionList.Item key={visao} selected={visao === atual} onClick={() => setAtual(visao)}>
            {visao}
          </OptionList.Item>
        ))}
      </OptionList.Root>
    </Stack>
  )
}
```

Arquivo: [`examples/OptionList/visoes-prontas.tsx`](../../examples/OptionList/visoes-prontas.tsx)

## Contrato técnico

**Tipo:** `compound` — componente puro, sem motor headless (não há comportamento interativo a herdar).

### Partes

| Parte  | Estilizada pelo baseline-ui | Classe CSS                                                               |
| ------ | --------------------------- | ------------------------------------------------------------------------ |
| `Root` | sim                         | `bl-option-list`                                                         |
| `Item` | sim                         | `bl-option-list-item` — `<button>` nativo: aceita `onClick` e `disabled` |

### Props

| Nome                   | Valores         | Default | Data-attribute |
| ---------------------- | --------------- | ------- | -------------- |
| `selected` (em `Item`) | `false`, `true` | `false` | `undefined`    |

#### Quando usar cada `selected`

| Valor   | Quando usar                                                                    |
| ------- | ------------------------------------------------------------------------------ |
| `false` | Opção comum.                                                                   |
| `true`  | A opção que está valendo: ganha fundo, letra mais forte e uma barra no começo. |

### Estados

- `selected`
- `hover`
- `pressed`
- `focus-visible`
- `disabled`

### Tokens consumidos

| Token                  | Origem                                              |
| ---------------------- | --------------------------------------------------- |
| `font.sans`            | `tokens/primitives.json`                            |
| `radius.lg`            | `tokens/primitives.json`                            |
| `shadow.card`          | `tokens/primitives.json`                            |
| `size.control-md`      | `tokens/primitives.json`                            |
| `space.2`              | `tokens/primitives.json`                            |
| `space.4`              | `tokens/primitives.json`                            |
| `font-size.md`         | `tokens/primitives.json`                            |
| `font-weight.regular`  | `tokens/primitives.json`                            |
| `line-height.compact`  | `tokens/primitives.json`                            |
| `duration.fast`        | `tokens/primitives.json`                            |
| `easing.standard`      | `tokens/primitives.json`                            |
| `font-weight.semibold` | `tokens/primitives.json`                            |
| `space.1`              | `tokens/primitives.json`                            |
| `focus-ring.width`     | `tokens/primitives.json`                            |
| `color.bg`             | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`      | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`         | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`     | `tokens/semantic.light.json (e semantic.dark.json)` |
