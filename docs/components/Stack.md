<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Stack

Empilha elementos em coluna ou linha, com espaço igual entre eles.

## Quando usar

- Organizar campos, botões ou blocos em uma só direção.

## Quando não usar

| Situação                                  | Em vez disso           |
| ----------------------------------------- | ---------------------- |
| O conteúdo se alinha em linhas e colunas. | Use [Grid](./Grid.md). |

## Obrigatório

- Espaço só pela escala: `gap` de 0 a 7. Não use pixels nem margens nos filhos.
- Envolva textos soltos em Text: o Stack não define fonte.
- Em linha com texto que você não controla, como nome ou e-mail, use `wrap`. Sem ele, uma palavra maior que a tela alarga a página, porque o texto não pode ser espremido até quebrar letra por letra.

## Recomendado

- Em linha, use `wrap` quando os itens puderem não caber na tela.
- Aproxime o que é do mesmo grupo (`gap` 1 a 3) e afaste grupos diferentes (4 a 7).

## Exemplos

### Cabeçalho de página

```tsx
import { Button, Stack, Text } from 'baseline-ui'

export default function CabecalhoDaPagina() {
  return (
    <Stack direction="row" align="center" justify="between" wrap>
      <Stack gap={1}>
        <Text variant="h1">Projetos</Text>
        <Text variant="muted-md">12 ativos</Text>
      </Stack>
      <Button>Novo projeto</Button>
    </Stack>
  )
}
```

Arquivo: [`examples/Stack/cabecalho.tsx`](../../examples/Stack/cabecalho.tsx)

## Contrato técnico

**Tipo:** `single` — componente puro, sem motor headless (não há comportamento interativo a herdar).

**Classe CSS:** `bl-stack`

### Props

| Nome        | Valores                                         | Default     | Data-attribute      |
| ----------- | ----------------------------------------------- | ----------- | ------------------- |
| `direction` | `row`, `column`                                 | `column`    | `data-bl-direction` |
| `gap`       | `0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`          | `4`         | `data-bl-gap`       |
| `align`     | `start`, `center`, `end`, `stretch`, `baseline` | `undefined` | `data-bl-align`     |
| `justify`   | `start`, `center`, `end`, `between`, `around`   | `undefined` | `data-bl-justify`   |

### Tokens consumidos

| Token     | Origem                   |
| --------- | ------------------------ |
| `space.1` | `tokens/primitives.json` |
| `space.2` | `tokens/primitives.json` |
| `space.3` | `tokens/primitives.json` |
| `space.4` | `tokens/primitives.json` |
| `space.5` | `tokens/primitives.json` |
| `space.6` | `tokens/primitives.json` |
| `space.7` | `tokens/primitives.json` |
