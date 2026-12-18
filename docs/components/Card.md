<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Card

Superfície que agrupa informações de um mesmo item.

## Quando usar

- Cada bloco é um item independente: um projeto, um plano, um resumo.

## Quando não usar

| Situação                                    | Em vez disso                     |
| ------------------------------------------- | -------------------------------- |
| O objetivo é só dar espaço entre elementos. | Use [Stack](./Stack.md) ou Grid. |
| É uma mensagem de estado do sistema.        | Use [Alert](./Alert.md).         |

## Obrigatório

- `interactive` só muda o visual: não dá foco nem teclado. Envolva o Card em um `<a>`, e não use `onClick` no próprio Card.
- Não coloque botões ou links dentro de um Card que já está dentro de um link.
- Envolva textos soltos em Text: o Card não define fonte.

## Recomendado

- Evite Card dentro de Card. Para separar partes, use Stack.
- Use `padding="none"` só quando o conteúdo já tem o próprio espaço, como imagem ou Accordion.

## Exemplos

### Resumo com uma ação

```tsx
import { Badge, Button, Card, Stack, Text } from 'baseline-ui'

export default function ResumoDoProjeto() {
  return (
    <Card>
      <Stack gap={3} align="start">
        <Badge variant="blue">Vídeo</Badge>
        <Stack gap={1}>
          <Text variant="h3">Campanha de verão</Text>
          <Text variant="muted-md">Três peças para revisar até sexta.</Text>
        </Stack>
        <Button variant="outline" size="sm">
          Revisar peças
        </Button>
      </Stack>
    </Card>
  )
}
```

Arquivo: [`examples/Card/resumo.tsx`](../../examples/Card/resumo.tsx)

### Cartão inteiro clicável

```tsx
import { Card, Stack, Text } from 'baseline-ui'

export default function CartaoClicavel() {
  return (
    // quem recebe foco e clique é o <a>; interactive só cuida do visual
    <a
      href="/projetos/campanha-de-verao"
      style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
    >
      <Card interactive>
        <Stack gap={1}>
          <Text variant="h3">Campanha de verão</Text>
          <Text variant="muted-md">Três peças para revisar</Text>
        </Stack>
      </Card>
    </a>
  )
}
```

Arquivo: [`examples/Card/clicavel.tsx`](../../examples/Card/clicavel.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-card`

### Props

| Nome          | Valores                  | Default | Data-attribute        |
| ------------- | ------------------------ | ------- | --------------------- |
| `padding`     | `none`, `sm`, `md`, `lg` | `md`    | `data-bl-padding`     |
| `interactive` | `true`, `false`          | `false` | `data-bl-interactive` |

#### Quando usar cada `padding`

| Valor  | Quando usar                        |
| ------ | ---------------------------------- |
| `none` | O conteúdo encosta na borda.       |
| `sm`   | Itens compactos, em listas densas. |
| `md`   | Uso geral.                         |
| `lg`   | Destaque, com pouco conteúdo.      |

### Estados

- `hover`
- `pressed`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `color.bg`            | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border-strong` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `radius.lg`           | `tokens/primitives.json`                            |
| `shadow.card`         | `tokens/primitives.json`                            |
| `shadow.popup`        | `tokens/primitives.json`                            |
| `space.3`             | `tokens/primitives.json`                            |
| `space.4`             | `tokens/primitives.json`                            |
| `space.6`             | `tokens/primitives.json`                            |
| `duration.fast`       | `tokens/primitives.json`                            |
| `easing.standard`     | `tokens/primitives.json`                            |
